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
- Use `src/content/writing-template.md` to draft future posts.
- Add the supplied resume as `public/resume.pdf`.

## Contact form

The home page form submits directly to Web3Forms. Create a `.env` file with
`PUBLIC_FORM_KEY=your_access_key` for local development, or add
`PUBLIC_FORM_KEY` to the environment variables for the static site build in
your deployment provider. `.env` is ignored by Git; `.env.example` documents
the variable without containing a key. The key is injected into the generated
client-side form because Web3Forms accepts browser submissions.
