# REVENGERS — Official Comic Universe Website

Premium Angular website for the REVENGERS post-apocalyptic superhero comic universe.

## Stack

- Angular 19 (standalone components)
- TypeScript + SCSS
- Angular Router (lazy-loaded routes)
- `@lucide/angular` icons

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`

## Project structure

```
src/app/
  core/                 # Shared services
  shared/components/    # Navbar, footer, cards, effects
  features/             # Page sections + detail views
  data/                 # Editable content (characters, comics, nav)
  models/               # TypeScript interfaces
```

## Content editing

- Characters: `src/app/data/characters.ts`
- Comics: `src/app/data/comics.ts`
- Navigation + contact/social placeholders: `src/app/data/navigation.ts`
- Artwork: `public/assets/images/`

Official artwork should replace the marked SVG placeholders. Contact email and social URLs are intentionally placeholder values until official details are provided.

## Routes

| Path | Description |
|------|-------------|
| `/` | Full cinematic homepage |
| `/comics/:slug` | Comic chapter detail |
| `/characters/:slug` | Character profile |
