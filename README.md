# SLADIMI VI Text Generator

A client-side logo/text generator with GTA VI / Vice City-inspired gradients, neon outlines, effects, and PNG export. It is an original implementation and is not affiliated with Rockstar Games.

## Run locally
Open `index.html` in a browser. For a local server, use VS Code Live Server or:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy to GitHub Pages
1. Create a **public** repository, e.g. `sladimi-vi-generator`.
2. Upload all files from this folder (especially `index.html`) to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. After GitHub publishes it, the website URL will be `https://YOUR-USERNAME.github.io/sladimi-vi-generator/`.

## Deploy to Vercel
Import the repository into Vercel. Framework preset: **Other**; build command and output directory are not needed for this static page.

## Features
- Text preview rendered to canvas
- 6 presets: Sunset VI, Neon, Chrome, Gold, Vice Pink, Retro
- Font choices, colors, outline, glow, letter spacing
- Rainbow outline, shadow, transparent/solid background
- PNG export at 1600x900
- Responsive UI
