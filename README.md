# SLADIMI Projects

A single GitHub repository containing the following independent projects. Their original files and functionality are preserved; only a small SLADIMI maintenance/collection credit has been added.

## Projects

- **Vercel Source Downloader** — `projects/vsd-vercel-source-downloader-main/`
- **VI Text Generator** — `projects/VI-Text-Generator/`

## Important deployment note

This repository is a collection/monorepo, not one combined application. The Vercel Source Downloader uses Next.js API routes (`/api/deployments` and `/api/download`), so it must be deployed on a server platform that supports Next.js API routes (for example, Vercel); GitHub Pages alone cannot run those backend routes. The VI Text Generator is supplied as a prebuilt static site; its original asset paths are root-relative, so deploy it at a site root or configure its base path before hosting it under a subfolder.

## Credits and rights

**SLADIMI** — repository collection and added maintenance credit. Original project names, code, and upstream author credits are retained. This notice does not replace or override any original license or third-party rights. Check each project's upstream license before redistribution or modification.
