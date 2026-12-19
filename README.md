# Portfolio website

Personal portfolio for an AI Automation Specialist: n8n workflows and AI automations for online businesses.

Built with [Astro](https://astro.build) and Tailwind CSS. Dark "cool, tech, friendly" theme with a light-mode toggle.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
```

## Where to edit things

| What | File |
| --- | --- |
| Name, links, booking URL, email, photo, location | `src/data/site.ts` (`site`) |
| Services and prices (₱ and $) | `src/data/site.ts` (`services`, `extras`) |
| How I work, tools, experience, testimonials | `src/data/site.ts` |
| Case studies | `src/content/projects/*.md` |
| Notes (blog posts) | `src/content/notes/*.md` (set `draft: true` to hide one) |
| Colours and fonts | `src/styles/global.css` |
| Photo | put it in `public/images/` and update `site.photo` |
| Resume | put `resume.pdf` in `public/` and set `site.resumeUrl: '/resume.pdf'` |

Search for `TODO` to find every placeholder.

## Contact form

Copy `.env.example` to `.env` and set `PUBLIC_CONTACT_WEBHOOK_URL` to an n8n webhook that accepts a JSON POST (`name`, `email`, `task`, `source`). Without it, the form opens an email to `site.email`.

## Deploy

Connect the GitHub repo to Netlify or Vercel (build command `npm run build`, output folder `dist`). Set `site.url` in `src/data/site.ts` to your domain first.
