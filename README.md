# Juan Ignacio Aguirre - Portfolio

Personal portfolio built with React + Vite + TypeScript.

## Deployment to Vercel

### Option 1: CLI (Recommended)

```bash
npm i -g vercel
vercel login
vercel
```

Follow the prompts:
- Set up and deploy? → Yes
- Which scope? → Your Vercel account
- Link to existing project? → No
- Project name: `portfolio` (or your preferred name)
- Directory? → `./` (current directory)
- Want to modify settings? → No (vercel.json handles this)

### Option 2: Git Integration

1. Push to GitHub/GitLab/Bitbucket
2. Import project in Vercel dashboard
3. Framework Preset: Vite (or auto-detected)
4. Build Command: `npm run build`
5. Output Directory: `dist`

### Custom Domain

After first deployment:
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain (e.g., `juaniaguir.repl.co`)
3. Follow DNS configuration instructions

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Tech Stack

- React 19
- Vite 8
- TypeScript
- i18next (i18n)
- React Router DOM