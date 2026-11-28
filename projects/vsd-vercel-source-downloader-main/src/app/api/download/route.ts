import { NextRequest, NextResponse } from 'next/server'
import archiver from 'archiver'

interface FileNode {
  name: string
  type: 'file' | 'directory' | 'lambda'
  link?: string
  children?: FileNode[]
}

interface DeploymentInfo {
  id: string
  url: string
  name: string
  alias?: string[]
  project?: { name: string }
}

interface FileToDownload {
  path: string
  link: string
}

async function makeRequest<T>(url: string, token: string, retries = 3): Promise<T> {
  let lastError: Error | null = null

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error?.message || `Request failed: ${response.status}`)
      }

      return response.json()
    } catch (error) {
      lastError = error as Error
      if (i < retries - 1) {
        await new Promise(r => setTimeout(r, 1000 * (i + 1)))
      }
    }
  }

  throw lastError
}

function getFileInfo(link: string): { type: 'hash' | 'path'; value: string } | null {
  const hashMatch = link.match(/\/files\/([a-f0-9]+)$/)
  if (hashMatch) {
    return { type: 'hash', value: hashMatch[1] }
  }

  const pathMatch = link.match(/\/files\/get\?path=(.+)$/)
  if (pathMatch) {
    return { type: 'path', value: decodeURIComponent(pathMatch[1]) }
  }

  return null
}

async function downloadFile(
  deploymentId: string,
  fileInfo: { type: 'hash' | 'path'; value: string },
  teamId: string | null,
  token: string,
  retries = 3
): Promise<Buffer> {
  let fileUrl: string

  if (fileInfo.type === 'hash') {
    fileUrl = `https://vercel.com/api/v7/deployments/${deploymentId}/files/${fileInfo.value}`
  } else {
    fileUrl = `https://vercel.com/api/v7/deployments/${deploymentId}/files/get?path=${encodeURIComponent(fileInfo.value)}`
  }

  if (teamId) {
    fileUrl += fileUrl.includes('?') ? `&teamId=${teamId}` : `?teamId=${teamId}`
  }

  let lastError: Error | null = null

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(fileUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to download file: ${response.status}`)
      }

      const data = await response.text()

      try {
        const json = JSON.parse(data)

        if (json.error) {
          throw new Error(json.error.message || 'API Error')
        }

        if (json.data && typeof json.data === 'string') {
          return Buffer.from(json.data, 'base64')
        }
        if (json.content && typeof json.content === 'string') {
          return Buffer.from(json.content, 'base64')
        }
        if (json.body && typeof json.body === 'string') {
          return Buffer.from(json.body, 'base64')
        }

        throw new Error('Unknown response format')
      } catch (e) {
        if (e instanceof SyntaxError) {
          return Buffer.from(data)
        }
        throw e
      }
    } catch (error) {
      lastError = error as Error
      if (i < retries - 1) {
        await new Promise(r => setTimeout(r, 500 * (i + 1)))
      }
    }
  }

  throw lastError
}

async function getDirectoryTree(
  deploymentUrl: string,
  dirPath: string,
  teamId: string | null,
  token: string
): Promise<FileNode[]> {
  let url = `https://vercel.com/api/file-tree/${deploymentUrl}?base=src/${dirPath}`
  if (teamId) {
    url += `&teamId=${teamId}`
  }

  return makeRequest<FileNode[]>(url, token)
}

// Collect all files recursively first
async function collectAllFiles(
  fileTree: FileNode[],
  deploymentUrl: string,
  teamId: string | null,
  token: string,
  basePath: string = ''
): Promise<FileToDownload[]> {
  const files: FileToDownload[] = []

  for (const node of fileTree) {
    const fullPath = basePath ? `${basePath}/${node.name}` : node.name

    if (node.type === 'directory') {
      let children = node.children
      if (!children) {
        try {
          children = await getDirectoryTree(deploymentUrl, fullPath, teamId, token)
        } catch (error) {
          console.error(`Failed to get directory tree for ${fullPath}:`, error)
          continue
        }
      }

      if (children && Array.isArray(children)) {
        const subFiles = await collectAllFiles(children, deploymentUrl, teamId, token, fullPath)
        files.push(...subFiles)
      }
    } else if (node.type === 'file' && node.link) {
      files.push({ path: fullPath, link: node.link })
    }
  }

  return files
}

// Download files in parallel batches
async function downloadFilesInBatches(
  files: FileToDownload[],
  deploymentId: string,
  teamId: string | null,
  token: string,
  batchSize: number = 10
): Promise<{ path: string; content: Buffer }[]> {
  const results: { path: string; content: Buffer }[] = []

  for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize)

    const batchResults = await Promise.allSettled(
      batch.map(async (file) => {
        const fileInfo = getFileInfo(file.link)
        if (!fileInfo) {
          throw new Error(`Could not parse link: ${file.link}`)
        }
        const content = await downloadFile(deploymentId, fileInfo, teamId, token)
        return { path: file.path, content }
      })
    )

    for (const result of batchResults) {
      if (result.status === 'fulfilled') {
        results.push(result.value)
      } else {
        console.error('Failed to download file:', result.reason)
      }
    }

    // Small delay between batches to avoid rate limiting
    if (i + batchSize < files.length) {
      await new Promise(r => setTimeout(r, 100))
    }
  }

  return results
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const token = searchParams.get('token')
  const deploymentId = searchParams.get('deployment')
  const teamId = searchParams.get('teamId')

  if (!token) {
    return NextResponse.json({ error: 'Token is required' }, { status: 400 })
  }

  if (!deploymentId) {
    return NextResponse.json({ error: 'Deployment ID is required' }, { status: 400 })
  }

  try {
    console.log(`Starting download for deployment: ${deploymentId}`)

    // Get deployment info
    let inspectUrl = `https://api.vercel.com/v13/deployments/${deploymentId}`
    if (teamId) {
      inspectUrl += `?teamId=${teamId}`
    }

    const deploymentInfo = await makeRequest<DeploymentInfo>(inspectUrl, token)
    const deploymentUrl = deploymentInfo.url || deploymentInfo.alias?.[0] || deploymentId
    const projectName = deploymentInfo.name || deploymentInfo.project?.name || 'source'

    console.log(`Deployment URL: ${deploymentUrl}, Project: ${projectName}`)

    // Get file tree
    let treeUrl = `https://vercel.com/api/file-tree/${deploymentUrl}?base=src`
    if (teamId) {
      treeUrl += `&teamId=${teamId}`
    }

    console.log(`Fetching file tree from: ${treeUrl}`)

    const fileTreeResponse = await makeRequest<FileNode[] | { files?: FileNode[]; children?: FileNode[]; error?: any }>(treeUrl, token)

    // Check for error in response
    if ((fileTreeResponse as any).error) {
      throw new Error(`File tree error: ${JSON.stringify((fileTreeResponse as any).error)}`)
    }

    let fileTree: FileNode[]
    if (Array.isArray(fileTreeResponse)) {
      fileTree = fileTreeResponse
    } else if ((fileTreeResponse as any).files) {
      fileTree = (fileTreeResponse as any).files
    } else if ((fileTreeResponse as any).children) {
      fileTree = (fileTreeResponse as any).children
    } else {
      console.log('File tree response:', JSON.stringify(fileTreeResponse).substring(0, 500))
      throw new Error('Unexpected file tree response format')
    }

    console.log(`Found ${fileTree.length} top-level items in file tree`)

    // Collect all files first
    console.log('Collecting all files...')
    const allFiles = await collectAllFiles(fileTree, deploymentUrl, teamId, token)
    console.log(`Found ${allFiles.length} files to download`)

    if (allFiles.length === 0) {
      return NextResponse.json({ error: 'No files found in deployment' }, { status: 404 })
    }

    // Download all files in parallel batches
    console.log('Downloading files in parallel...')
    const downloadedFiles = await downloadFilesInBatches(allFiles, deploymentInfo.id, teamId, token, 15)
    console.log(`Successfully downloaded ${downloadedFiles.length} files`)

    // Create ZIP archive
    console.log('Creating ZIP archive...')
    const archive = archiver('zip', { zlib: { level: 5 } }) // Lower compression for speed
    const chunks: Buffer[] = []

    archive.on('data', (chunk) => chunks.push(chunk))
    archive.on('warning', (err) => console.warn('Archive warning:', err))
    archive.on('error', (err) => { throw err })

    // Add all downloaded files to archive
    for (const file of downloadedFiles) {
      archive.append(file.content, { name: file.path })
    }

    // Finalize archive
    archive.finalize()

    // Wait for archive to finish
    await new Promise<void>((resolve, reject) => {
      archive.on('end', resolve)
      archive.on('error', reject)
    })

    const zipBuffer = Buffer.concat(chunks)
    const filename = `${projectName}-source.zip`

    console.log(`ZIP created: ${filename}, size: ${(zipBuffer.length / 1024 / 1024).toFixed(2)} MB`)

    return new NextResponse(zipBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': zipBuffer.length.toString(),
      },
    })
  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Download failed' },
      { status: 500 }
    )
  }
}

export const maxDuration = 300 // 5 minutes timeout for large downloads
export const dynamic = 'force-dynamic'
