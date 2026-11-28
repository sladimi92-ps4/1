import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'VSD - Vercel Source Downloader'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a0a',
          backgroundImage: 'radial-gradient(circle at center, rgba(34, 197, 94, 0.15) 0%, transparent 50%)',
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 120,
            height: 120,
            borderRadius: 24,
            background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
            marginBottom: 32,
            fontSize: 48,
            fontWeight: 800,
            color: 'white',
          }}
        >
          VSD
        </div>

        {/* Title */}
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            fontWeight: 800,
            color: '#fafafa',
            marginBottom: 16,
            letterSpacing: -2,
          }}
        >
          Vercel Source Downloader
        </div>

        {/* Description */}
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            color: '#a1a1aa',
            marginBottom: 48,
          }}
        >
          Download source code from Vercel deployments as ZIP files
        </div>

        {/* Features */}
        <div
          style={{
            display: 'flex',
            gap: 48,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 22,
              color: '#22c55e',
            }}
          >
            <span style={{ fontSize: 28 }}>&#x2713;</span> Free & Open Source
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 22,
              color: '#22c55e',
            }}
          >
            <span style={{ fontSize: 28 }}>&#x2713;</span> Fast Downloads
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 22,
              color: '#22c55e',
            }}
          >
            <span style={{ fontSize: 28 }}>&#x2713;</span> Secure
          </div>
        </div>

        {/* Author */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            display: 'flex',
            fontSize: 20,
            color: '#71717a',
          }}
        >
          Built by Md Shahjalal
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
