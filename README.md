# Ayesha Naaz — Portfolio

Personal developer portfolio for **Ayesha Naaz**, AI + Full-Stack Developer, showcasing full-stack web applications, AI-assisted systems, technical skills, experience, and interactive Q&A.

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4
- **Motion & Icons:** Motion (`motion/react`), Lucide React

## Running Locally

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`. No API keys or environment variables are required—the contact form opens the visitor's default email app with recipient, subject, and message prefilled.

## Editing Content

All portfolio copy, skills, experience entries, projects, education, achievements, and Q&A items live in `src/data/portfolioData.ts`. Edit that file directly to update any text, links, or project details.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/) (framework preset: **Vite**).
3. Build command: `npm run build` · Output directory: `dist`.
4. Deploy—no environment variables are required.
