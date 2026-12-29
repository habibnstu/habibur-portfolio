# Habibur Rahman Portfolio

Personal portfolio of **MD. Habibur Rahman**, .NET Full Stack Developer.

**Live site:** https://habibur-portfolio-six.vercel.app

## Features

- About, experience, training, education, skills, projects and services sections
- Project tabs: professional, personal and practice projects
- Light and dark theme
- "Ask about me" assistant with prepared answers
- Contact form (EmailJS) and WhatsApp links
- CV download
- Responsive layout, reduced-motion support, sitemap and robots.txt

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion

## Getting started

```bash
git clone https://github.com/habibnstu/habibur-portfolio.git
cd habibur-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

For the contact form, create `.env.local`:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Editing content

Text and lists live in `src/data/` (profile, projects, skills, experience, education, training, services, testimonials). The CV is in `public/cv/`.

## Contact

- GitHub: [@habibnstu](https://github.com/habibnstu)
- LinkedIn: [habibnstu](https://linkedin.com/in/habibnstu)
