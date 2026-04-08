
# Mahima Kopalle — Portfolio

Modern, interactive portfolio with Neal.fun-inspired design. Dark mode, glassmorphism, neon teal accents.

## 📦 Managing Projects (links-only)

Edit [src/integrations/projects.ts](src/integrations/projects.ts) — the UI auto-renders from this config.

### Scalable workflow

To add a new project, you only need to:
1. Push the project to GitHub
2. Deploy it (Vercel or any hosting)
3. Add `github` + `live` links in `src/integrations/projects.ts`

**Important validation rule:** a project renders only if BOTH `github` and `live` are present. If either is missing/empty, it is automatically skipped.

## 🌐 Deploy on Vercel

Push to GitHub → Vercel → New Project → Import → Framework: Vite → Deploy.

## 📁 Key Files

- `src/integrations/projects.ts` — Project links config (github + live)
- `src/integrations/utils.ts` — Validation helper (`isValidProject`)
- `src/index.css` — Design system tokens
- `src/components/` — UI sections (Navbar, Hero, Projects, Collab, About)
