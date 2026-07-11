# IntelliScholar Research Assistant

IntelliScholar is a research assistant web app designed to help users explore academic papers, summarize findings, compare results, and visualize knowledge relationships. It combines a modern TypeScript + React frontend with a lightweight backend to power an intelligent research workflow.

## Features

- AI-powered chat for research guidance
- Paper summary and deep analysis screens
- Bibliography and comparison tools
- Knowledge graph and analytics views
- Search interface with paper details and saved projects
- User profile and notifications

## Project Structure

- `src/` - application source code
- `src/components/` - UI screens and reusable components
- `server.ts` - backend server entrypoint
- `package.json` - project scripts and dependencies
- `tsconfig.json` / `vite.config.ts` - TypeScript and Vite configuration

## Prerequisites

- Node.js 18+ or compatible version
- npm 10+ (or yarn if you prefer, but commands below use npm)

## Build and Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment variables if needed.
   - Copy the example file if present:
     ```bash
     cp .env.example .env
     ```
   - Add any required API keys or configuration values to `.env`.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open the app in your browser at:
   ```
   http://localhost:5173
   ```

## Production Build

To create an optimized production build:

```bash
npm run build
```

Then serve the production output locally for testing:

```bash
npm run preview
```

## GitHub Deployment

The repository is already configured for GitHub. After making changes:

```bash
git add .
git commit -m "Update project content"
git push
```

## Notes

- Make sure the backend server is running if the app depends on any local API endpoints.
- Adjust `.env` settings before deploying if your app uses external services or API keys.

---

Built for easy research workflows and fast local development.