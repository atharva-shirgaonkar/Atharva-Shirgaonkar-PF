# Atharva Shirgaonkar · Portfolio

Static portfolio built with Astro, Markdown content, plain CSS, and one small
vanilla JavaScript request trace. No analytics or runtime UI libraries.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Astro writes static output to `dist/`, suitable for Vercel or GitHub Pages.
Set the canonical `site` URL in `astro.config.mjs` to the final production
domain before publishing. For a GitHub Pages project site hosted below a
repository path, also configure Astro's `base` and use that base in internal
links.

## Content

- Case studies live in `src/content/projects/`.
- Home profile, experience, skills, and education live in `src/data/home.ts`.
- Use `src/content/writing/_template.md` to draft future posts.
- Add the supplied resume as `public/resume.pdf`.
