# VSD - Vercel Source Downloader

Download and backup source code from your Vercel deployments as ZIP files.

[![Live Demo](https://img.shields.io/badge/demo-live-green)](https://vsourced.vercel.app/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)

## Features

- **Fast Downloads** - Parallel file downloads for maximum speed
- **ZIP Export** - Get your entire deployment as a single compressed file
- **Secure** - Your credentials are never stored. Everything runs locally
- **Free & Open Source** - MIT Licensed, use it however you want

## Live Demo

Try it now: [https://vsourced.vercel.app/](https://vsourced.vercel.app/)

## How It Works

1. **Enter your Vercel API Token** - Get it from [Vercel Account Settings](https://vercel.com/account/tokens)
2. **Add Team ID (optional)** - Required for team projects
3. **Select a Project & Deployment** - Browse your projects or enter a deployment URL directly
4. **Download** - Get your source code as a ZIP file

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [React 18](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Archiver](https://www.archiverjs.com/) - ZIP file creation

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shahjalal-bu/vsd-vercel-source-downloader.git
   cd vsd-vercel-source-downloader
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file (optional):
   ```bash
   cp .env.example .env.local
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_SITE_URL` | Site URL for SEO | `https://vsourced.vercel.app` |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main UI component
│   ├── layout.tsx            # Root layout with SEO
│   ├── globals.css           # Global styles
│   ├── sitemap.ts            # SEO sitemap
│   └── api/
│       ├── deployments/      # Fetch projects & deployments
│       │   └── route.ts
│       └── download/         # Download & ZIP source code
│           └── route.ts
public/
├── manifest.json             # PWA manifest
├── robots.txt                # SEO robots file
└── icon.svg                  # App icon
```

## API Endpoints

### GET `/api/deployments`

Fetches projects and deployments from Vercel.

**Query Parameters:**
- `token` (required) - Vercel API token
- `teamId` (optional) - Team identifier
- `project` (optional) - Filter by project

### GET `/api/download`

Downloads deployment source code as ZIP.

**Query Parameters:**
- `token` (required) - Vercel API token
- `deployment` (required) - Deployment ID or URL
- `teamId` (optional) - Team identifier

## Security

- **No data storage** - Credentials are never stored on the server
- **Client-side only** - Tokens exist only in browser memory
- **Direct API calls** - Your token is only sent to Vercel's API

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/shahjalal-bu/vsd-vercel-source-downloader)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Md Shahjalal**

- Website: [mdshahjalal.netlify.app](https://mdshahjalal.netlify.app/)
- GitHub: [@shahjalal-bu](https://github.com/shahjalal-bu)
- LinkedIn: [shahjalal-bu](https://www.linkedin.com/in/shahjalal-bu/)

## Acknowledgments

- [Vercel](https://vercel.com/) for their excellent API
- [Next.js](https://nextjs.org/) team for the amazing framework
