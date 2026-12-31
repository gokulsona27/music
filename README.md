# Glass Harbor — Official Artist Website

A responsive, studio-inspired artist website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**, pre-configured for automatic deployment to **GitHub Pages** from the `main` branch.

## Features

- **Hero Section**: Featured single artwork, streaming links (Spotify, Apple Music, YouTube, SoundCloud, Bandcamp), and direct CTAs.
- **Interactive Audio Player & Discography**: Sticky audio player powered by a clean **Web Audio API** polyphonic synthesizer (no broken external audio URLs), real-time animated waveform visualizer, track scrubbing, volume control, and filterable releases (All, Albums, EPs, Singles).
- **Tour & Live Dates**: Upcoming shows with venue details, ticket status indicators, and a toggle to view past dates.
- **Bio & Electronic Press Kit (EPK)**: Band biography, stage plot / technical rider summary, high-resolution press photo downloads, and a one-click copyable press quote.
- **Booking & Newsletter Forms**: Client-side validated inquiry form (Live Booking, Press, Sync Licensing, Collaboration) and mailing list signup with confirmation states.

## Local Development

```bash
npm install
npm run dev
```

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages (`main` Branch)

1. **Check `vite.config.ts`**:
   - By default, `base` is set to `'./'` so relative paths (`./images/...`) resolve cleanly under any GitHub Pages subpath.
   - If you prefer an explicit repo path, change `base: './'` to `base: '/<YOUR-REPO-NAME>/'`.

2. **Initialize Git and push to the `main` branch**:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages in your repository**:
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Every push to `main` (or manual run via **Actions → Deploy to GitHub Pages → Run workflow**) will automatically run `.github/workflows/deploy.yml` and publish `./dist`.

## Project Structure

- `src/components/` — Modular UI sections (`Header`, `Hero`, `AudioPlayer`, `Discography`, `TourSection`, `EpkSection`, `ContactSection`, `Footer`)
- `src/data/` — Band releases, tracks, tour dates, press quotes, stage plot, and technical rider data
- `src/lib/` — Safe Web Audio API synthesizer engine for interactive playback
- `public/images/` — Local cover artwork and press photography referenced via relative `./images/...` paths
- `.github/workflows/deploy.yml` — Automated GitHub Pages build and deployment pipeline
