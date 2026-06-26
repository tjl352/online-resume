# Online Resume - GitHub Pages

A static online resume portfolio built with React, TypeScript, Vite, and Playwright. It is designed for GitHub Pages now and can move to Vercel later without a backend or database.

## Features

- Resume landing page
- Downloadable PDF resume
- Downloadable Word resume
- Projects section
- Skills section
- Contact section
- Playwright smoke tests
- GitHub Pages deployment workflow

## Tech Stack

- React
- TypeScript
- Vite
- Playwright
- GitHub Actions
- GitHub Pages

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL Vite prints in your terminal.

## Run Tests

```bash
npx playwright install
npm run test:e2e
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

1. Create a new GitHub repo named `online-resume-github-pages`.
2. Push this project to the repo.
3. In GitHub, go to **Settings > Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Push to `main`.
6. The site should publish at:

```text
https://YOUR_USERNAME.github.io/online-resume-github-pages/
```

## Important GitHub Pages Base Path

The deployment workflow sets:

```text
VITE_BASE=/online-resume-github-pages/
```

If you rename the repo, update `.github/workflows/deploy.yml` to match the new repo name.

Examples:

```text
Repo name: resume-site
VITE_BASE=/resume-site/
```

For a user/organization site like `YOUR_USERNAME.github.io`, you can use:

```text
VITE_BASE=/
```

## Edit Your Resume Content

Update the main website content here:

```text
src/data/resume.ts
```

Replace the static resume files here:

```text
public/resume/Thomas-Lee-Resume.pdf
public/resume/Thomas-Lee-Resume.docx
```

## Moving to Vercel Later

This project can deploy to Vercel as-is. Usually you only need to import the GitHub repo into Vercel and keep the Vite defaults.

For Vercel, use:

```text
VITE_BASE=/
```
