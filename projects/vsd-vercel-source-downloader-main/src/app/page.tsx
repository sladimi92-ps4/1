'use client'

import { useState } from 'react'

interface Deployment {
  uid: string
  name: string
  url: string
  created: number
  state: string
}

// Icons
const KeyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/>
  </svg>
)

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" x2="12" y1="15" y2="3"/>
  </svg>
)

const ZipIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
    <line x1="12" x2="12" y1="11" y2="17"/>
    <line x1="9" x2="15" y1="14" y2="14"/>
  </svg>
)

const RocketIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
  </svg>
)

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
)

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
)

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" x2="22" y1="12" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
)

export default function Home() {
  const [token, setToken] = useState('')
  const [teamId, setTeamId] = useState('')
  const [project, setProject] = useState('')
  const [deployment, setDeployment] = useState('')
  const [manualDeployment, setManualDeployment] = useState('')
  const [deployments, setDeployments] = useState<Deployment[]>([])
  const [projects, setProjects] = useState<string[]>([])
  const [fetching, setFetching] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState('')
  const [useManual, setUseManual] = useState(false)

  const fetchDeployments = async () => {
    if (!token) return
    setFetching(true)
    setError('')
    setSuccess('')

    try {
      const params = new URLSearchParams({ token })
      if (teamId) params.append('teamId', teamId)

      const res = await fetch(`/api/deployments?${params}`)
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to fetch deployments')

      setDeployments(data.deployments || [])
      setProjects(data.projects || [])

      if (data.deployments?.length > 0) {
        setSuccess(`Found ${data.deployments.length} deployments across ${data.projects?.length || 0} projects`)
      } else {
        setSuccess(`Found ${data.projects?.length || 0} projects`)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch deployments')
      setDeployments([])
      setProjects([])
    } finally {
      setFetching(false)
    }
  }

  const fetchProjectDeployments = async (projectName: string) => {
    if (!token || !projectName) return
    setFetching(true)
    setError('')

    try {
      const params = new URLSearchParams({ token, project: projectName })
      if (teamId) params.append('teamId', teamId)

      const res = await fetch(`/api/deployments?${params}`)
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to fetch deployments')

      setDeployments(data.deployments || [])
      setSuccess(`Found ${data.deployments?.length || 0} deployments for ${projectName}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch deployments')
    } finally {
      setFetching(false)
    }
  }

  const filteredDeployments = project ? deployments.filter(d => d.name === project) : deployments

  const handleDownload = async () => {
    const deploymentId = useManual ? manualDeployment : deployment
    if (!token || !deploymentId) {
      setError('Please provide token and deployment ID/URL')
      return
    }

    setDownloading(true)
    setError('')
    setSuccess('')
    setProgress(0)
    setStatusText('Preparing download...')

    try {
      const params = new URLSearchParams({ token, deployment: deploymentId })
      if (teamId) params.append('teamId', teamId)

      setStatusText('Fetching file list...')
      setProgress(10)

      const res = await fetch(`/api/download?${params}`)

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Download failed')
      }

      setStatusText('Downloading files...')
      setProgress(50)

      const contentDisposition = res.headers.get('content-disposition')
      const filenameMatch = contentDisposition?.match(/filename="(.+)"/)
      const filename = filenameMatch ? filenameMatch[1] : 'vercel-source.zip'

      setProgress(80)
      setStatusText('Creating ZIP file...')

      const blob = await res.blob()
      setProgress(100)
      setStatusText('Download complete!')

      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      setSuccess(`Successfully downloaded ${filename}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed')
    } finally {
      setDownloading(false)
      setProgress(0)
      setStatusText('')
    }
  }

  const selectedDeployment = deployments.find(d => d.uid === deployment)

  return (
    <div className="page-wrapper">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">VSD</div>
            <span className="nav-logo-text">VSD</span>
          </a>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#app" className="nav-link">Download</a>
            <a href="https://github.com/shahjalal-bu" target="_blank" rel="noopener noreferrer" className="nav-cta">
              GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Open Source Tool
          </div>

          <h1 className="hero-title">
            Download Your <span className="hero-title-gradient">Vercel</span> Source Code
          </h1>

          <p className="hero-description">
            VSD (Vercel Source Downloader) lets you easily backup and download source code from any Vercel deployment. Just enter your credentials and get a ZIP file instantly.
          </p>

          <div className="hero-buttons">
            <a href="#app" className="hero-btn-primary">
              <DownloadIcon />
              Start Downloading
            </a>
            <a href="https://github.com/shahjalal-bu" target="_blank" rel="noopener noreferrer" className="hero-btn-secondary">
              <GithubIcon />
              View on GitHub
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">100%</div>
              <div className="hero-stat-label">Free & Open Source</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">Fast</div>
              <div className="hero-stat-label">Parallel Downloads</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">Secure</div>
              <div className="hero-stat-label">No Data Stored</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="main-section" id="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Use VSD?</h2>
            <p className="section-subtitle">Simple, fast, and secure way to backup your Vercel projects</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <RocketIcon />
              </div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-desc">Downloads files in parallel batches for maximum speed</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <ZipIcon />
              </div>
              <h3 className="feature-title">ZIP Export</h3>
              <p className="feature-desc">Get your entire source code as a single ZIP file</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <ShieldIcon />
              </div>
              <h3 className="feature-title">Secure</h3>
              <p className="feature-desc">Your credentials are never stored. Everything runs locally</p>
            </div>
          </div>
        </div>
      </section>

      {/* App Section */}
      <section className="main-section" id="app">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Download Source Code</h2>
            <p className="section-subtitle">Enter your Vercel credentials to get started</p>
          </div>

          <div className="app-section">
            {/* Authentication Card */}
            <div className="card">
              <div className="card-header">
                <div className="card-icon card-icon-green">
                  <KeyIcon />
                </div>
                <div>
                  <div className="card-title">Authentication</div>
                  <div className="card-subtitle">Enter your Vercel API credentials</div>
                </div>
              </div>

              <div className="form-group">
                <label className="label">Vercel API Token</label>
                <input
                  type="password"
                  className="input"
                  placeholder="vcp_xxxxxxxxxxxxxxxx"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                />
                <p className="help-text">
                  Get your token from{' '}
                  <a href="https://vercel.com/account/tokens" target="_blank" rel="noopener noreferrer" className="link">
                    vercel.com/account/tokens
                  </a>
                </p>
              </div>

              <div className="form-group">
                <label className="label">Team ID (optional)</label>
                <input
                  type="text"
                  className="input"
                  placeholder="team_xxxxxxxx"
                  value={teamId}
                  onChange={(e) => setTeamId(e.target.value)}
                />
                <p className="help-text">Required for team projects. Find it in your team settings URL.</p>
              </div>

              <button
                className="button button-secondary"
                onClick={fetchDeployments}
                disabled={!token || fetching}
              >
                {fetching ? (
                  <span className="loading">
                    <span className="spinner"></span>
                    Fetching...
                  </span>
                ) : (
                  'Fetch Projects & Deployments'
                )}
              </button>
            </div>

            {/* Alerts */}
            {error && <div className="error">{error}</div>}
            {success && !downloading && <div className="success">{success}</div>}

            {/* Download Card */}
            <div className="card">
              <div className="card-header">
                <div className="card-icon card-icon-blue">
                  <DownloadIcon />
                </div>
                <div>
                  <div className="card-title">Download Source</div>
                  <div className="card-subtitle">Select a deployment to download</div>
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={useManual}
                    onChange={(e) => setUseManual(e.target.checked)}
                  />
                  Enter deployment ID/URL manually
                </label>
              </div>

              {useManual ? (
                <div className="form-group">
                  <label className="label">Deployment ID or URL</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="dpl_xxx or project-xxx.vercel.app"
                    value={manualDeployment}
                    onChange={(e) => setManualDeployment(e.target.value)}
                  />
                  <p className="help-text">
                    Enter deployment ID (dpl_xxx) or deployment URL (your-project-xxx.vercel.app)
                  </p>
                </div>
              ) : (
                <>
                  {projects.length > 0 && (
                    <div className="form-group">
                      <label className="label">Project</label>
                      <select
                        className="select"
                        value={project}
                        onChange={(e) => {
                          const newProject = e.target.value
                          setProject(newProject)
                          setDeployment('')
                          if (newProject) fetchProjectDeployments(newProject)
                        }}
                      >
                        <option value="">Select a project</option>
                        {projects.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {filteredDeployments.length > 0 && (
                    <div className="form-group">
                      <label className="label">Deployment</label>
                      <select
                        className="select"
                        value={deployment}
                        onChange={(e) => setDeployment(e.target.value)}
                      >
                        <option value="">Select a deployment</option>
                        {filteredDeployments.map((d) => (
                          <option key={d.uid} value={d.uid}>
                            {d.name} - {new Date(d.created).toLocaleDateString()} ({d.state})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {selectedDeployment && (
                    <div className="deployment-info">
                      <p><span>Project</span> <strong>{selectedDeployment.name}</strong></p>
                      <p><span>URL</span> <strong>{selectedDeployment.url}</strong></p>
                      <p><span>Created</span> <strong>{new Date(selectedDeployment.created).toLocaleString()}</strong></p>
                      <p><span>State</span> <strong>{selectedDeployment.state}</strong></p>
                    </div>
                  )}
                </>
              )}

              {downloading && (
                <div className="progress-container">
                  <p className="status-text">{statusText}</p>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>
              )}

              <button
                className="button button-primary"
                onClick={handleDownload}
                disabled={(!useManual && !deployment) || (useManual && !manualDeployment) || !token || downloading}
                style={{ marginTop: 20 }}
              >
                {downloading ? (
                  <span className="loading">
                    <span className="spinner"></span>
                    Downloading...
                  </span>
                ) : (
                  <>
                    <DownloadIcon />
                    Download as ZIP
                  </>
                )}
              </button>
            </div>

            {/* How it works */}
            <div className="card steps-card">
              <div className="card-header">
                <div className="card-icon card-icon-purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                    <path d="M12 17h.01"/>
                  </svg>
                </div>
                <div>
                  <div className="card-title">How it works</div>
                  <div className="card-subtitle">Quick guide to get started</div>
                </div>
              </div>

              <div className="steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-text">Get your Vercel API token from account settings</div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-text">Add Team ID if accessing team projects</div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-text">Click "Fetch Projects" to load your deployments</div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-text">Select deployment or enter URL manually</div>
                </div>
                <div className="step">
                  <div className="step-number">5</div>
                  <div className="step-text">Click download and get your ZIP file</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">VSD</div>
            <span className="footer-name">Vercel Source Downloader</span>
          </div>

          <div className="footer-divider"></div>

          <p className="footer-author">
            Built with care by{' '}
            <a href="https://mdshahjalal.netlify.app/" target="_blank" rel="noopener noreferrer">
              Md Shahjalal
            </a>
          </p>

          <div className="footer-links">
            <a href="https://mdshahjalal.netlify.app/" target="_blank" rel="noopener noreferrer" className="footer-link">
              <GlobeIcon />
              Portfolio
            </a>
            <a href="https://github.com/shahjalal-bu" target="_blank" rel="noopener noreferrer" className="footer-link">
              <GithubIcon />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/shahjalal-bu/" target="_blank" rel="noopener noreferrer" className="footer-link">
              <LinkedInIcon />
              LinkedIn
            </a>
          </div>

          <p className="footer-copy">
            &copy; {new Date().getFullYear()} VSD. Open source under MIT License. <span>Collection maintained by SLADIMI.</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
