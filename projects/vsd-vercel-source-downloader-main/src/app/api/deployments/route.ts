import { NextRequest, NextResponse } from 'next/server'

interface Deployment {
  uid: string
  name: string
  url: string
  created: number
  state: string
}

interface DeploymentsResponse {
  deployments: Deployment[]
  pagination?: {
    next?: number
  }
}

interface Project {
  id: string
  name: string
}

interface ProjectsResponse {
  projects: Project[]
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const token = searchParams.get('token')
  const teamId = searchParams.get('teamId')
  const projectFilter = searchParams.get('project')

  if (!token) {
    return NextResponse.json({ error: 'Token is required' }, { status: 400 })
  }

  try {
    // First, fetch all projects to get the full list
    let projectsUrl = 'https://api.vercel.com/v9/projects?limit=100'
    if (teamId) {
      projectsUrl += `&teamId=${teamId}`
    }

    const projectsResponse = await fetch(projectsUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    let allProjects: string[] = []
    if (projectsResponse.ok) {
      const projectsData: ProjectsResponse = await projectsResponse.json()
      allProjects = projectsData.projects.map(p => p.name)
    }

    // Build deployments URL
    let url = 'https://api.vercel.com/v6/deployments?limit=100'
    if (teamId) {
      url += `&teamId=${teamId}`
    }
    // If a specific project is requested, filter by it
    if (projectFilter) {
      url += `&projectId=${encodeURIComponent(projectFilter)}`
    }

    // Fetch deployments (potentially multiple pages)
    let allDeployments: Deployment[] = []
    let nextTimestamp: number | undefined

    // Fetch up to 3 pages (300 deployments)
    for (let page = 0; page < 3; page++) {
      let pageUrl = url
      if (nextTimestamp) {
        pageUrl += `&until=${nextTimestamp}`
      }

      const response = await fetch(pageUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const errorData = await response.json()
        return NextResponse.json(
          { error: errorData.error?.message || 'Failed to fetch deployments' },
          { status: response.status }
        )
      }

      const data: DeploymentsResponse = await response.json()

      if (!data.deployments || data.deployments.length === 0) {
        break
      }

      allDeployments = allDeployments.concat(data.deployments)

      // Check if there are more pages
      if (data.pagination?.next) {
        nextTimestamp = data.pagination.next
      } else {
        break
      }
    }

    // Filter only READY deployments
    const readyDeployments = allDeployments.filter((d) => d.state === 'READY')

    // Sort by creation time (newest first)
    readyDeployments.sort((a, b) => b.created - a.created)

    // Get unique project names from deployments
    const deploymentProjects = [...new Set(readyDeployments.map((d) => d.name))]

    // Merge with all projects list
    const projects = [...new Set([...allProjects, ...deploymentProjects])].sort()

    return NextResponse.json({
      deployments: readyDeployments,
      projects,
      totalFetched: allDeployments.length,
    })
  } catch (error) {
    console.error('Error fetching deployments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch deployments' },
      { status: 500 }
    )
  }
}
