# Charles Trangay’s portfolio

[www.charlestrangay.com](https://www.charlestrangay.com) is a static Astro site with strict TypeScript, Tailwind CSS 4 and local images. Astro renders the homepage and 404 page at build time. Native links and the system color scheme work without JavaScript.

## Local development

Use Node.js 24 LTS and pnpm 11.24.0, pinned in `package.json`. Use a checkout with Git symlinks enabled so the original public image URLs work.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). To check and preview a production build, run these commands from the repository root.

```sh
pnpm lint
pnpm check
pnpm build
pnpm preview
```

`pnpm check` runs Astro diagnostics and TypeScript. Biome checks formatting and lint rules for supported files, including Astro frontmatter. Astro checks template references. Use `pnpm format` or `pnpm lint:fix` for automatic fixes.

## Editing the site

- Update your name, role, email and profiles in `src/data/profile.ts`. Keep the `mailto:` prefix on the email link. Refresh `public/share.jpg` if you change the name or role shown in the social preview.
- Add a project to `src/data/projects.ts` in display order. Import its image and supply a title, description, alt text, technologies and GitHub URL. Include `liveUrl` only for a working demo with a different URL.
- Put original images in `src/assets/`. All project images use a 2:1 crop. Set `position` to `"left"` or `"right"` when the important details are off-center. Keep important details near the center and check the result at mobile and desktop widths. Astro and Sharp generate responsive WebP images by default. Set `format` to `"avif"` for photos when it improves size and quality.
- Keep stable files in `public/`. The original project screenshot URLs are preserved with symlinks to their sources. New cards need no public copies. The original [CareLink photo](https://images.unsplash.com/photo-1634838080334-28befa9efe80) is stored locally.
- Edit sections and the inline Tabler icons in `src/components/`. The icons are covered by [the Tabler license](TABLER-LICENSE.txt).
- `src/layouts/Site.astro` owns metadata, the early theme preference check and the page shell. `src/pages/` contains the homepage, 404, robots and sitemap routes. Update the sitemap if you add another indexable page.
- Tailwind utilities live in the templates. Shared theme tokens and animation keyframes live in `src/styles/global.css`. Scroll reveals and pointer tilt live in `src/scripts/motion.ts`. The interactive SVG and arrow animation live in `src/components/Target.astro`. Space Grotesk is served locally under the [SIL Open Font License](public/space-grotesk-license.txt).

## CI and Vercel deployment

GitHub Actions runs lint, type checks and a static build on pull requests to `main`, pushes to `main` and manual runs. The workflow has read-only repository access. Vercel handles preview and production deployments through its Git integration.

In Vercel, use the repository root, the Astro preset, Node.js 24 and `main` as the production branch. Keep the existing custom domain and Web Analytics settings.

`vercel.json` sets the frozen pnpm install, `pnpm build` and the static `dist/` output. It also redirects the old `/portfolio` route to `/`. The canonical domain is configured in `astro.config.mjs`. Analytics is included only in Vercel builds.
