<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

- This repo is a single Next.js marketing site; the standard npm scripts in `package.json` are the source of truth for lint/build/run, and `README.md` documents the dev server entry point.
- No automated test script is configured currently; `npm run test --if-present` is a safe no-op check.
- The quote form is static and has no backend action; submitting it performs a GET navigation with query parameters and clears the visible fields.
- Restart `npm run dev` after refreshing `node_modules`; Turbopack can exit if dependencies are replaced while the dev server is running.
- The image directory currently only contains `IMAGE-LIST.txt`, so dev logs can include expected 404s for placeholder photo filenames while the fallback UI still renders.
