# Mahima_Portfolio

Modern, interactive portfolio with Neal.fun-inspired design. Dark mode, glassmorphism, neon teal accents.

Modern, interactive portfolio with Neal.fun-inspired design. Dark mode, glassmorphism, neon teal accents.

## 📦 Managing Projects

Edit **`src/data/projects.ts`** — the UI auto-renders from this data.

### Scalable workflow (links only)

To add a new project, you only need to:
1. Push the project to GitHub
2. Deploy it (Vercel or any hosting)
3. Add `github` + `live` links in `src/data/projects.ts`

**Important validation rule:** a project is rendered only if BOTH `github` and `live` are present. If either is missing/empty, the project is automatically skipped.

### House Price Predictor link (Flask app)

The **House Price Predictor** is a separate Flask app (in your ML workspace) that should be deployed independently.
This portfolio links to it using a Vite environment variable:

- `VITE_HOUSE_PRICE_PREDICTOR_URL` — set this to the deployed URL of your Flask app (example: `https://your-app.onrender.com/`).
- `VITE_HOUSE_PRICE_PREDICTOR_GITHUB_URL` — set this to the GitHub repo URL of that project.

On Vercel: Project Settings → Environment Variables → add `VITE_HOUSE_PRICE_PREDICTOR_URL` → redeploy.

## 🌐 Deploy on Vercel

Push to GitHub → Vercel → New Project → Import → Framework: Vite → Deploy.

## 📁 Key Files

- `src/data/projects.ts` — All project data
- `src/index.css` — Design system tokens
- `src/components/` — UI sections (Navbar, Hero, Projects, Collab, About)
