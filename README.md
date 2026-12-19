# next.config.ts import breaks `next build --webpack` (ERR_REQUIRE_ESM)

Minimal reproduction for a Next.js bug: when `next.config.ts` has any runtime
import, Next's config require hook deletes Node's native `.mjs` require handler.
`@tailwindcss/node` 4.3.4+ then can't `require()` ESM-only `magic-string`.

```sh
npm install
npm run build        # next build --webpack → ERR_REQUIRE_ESM in app/globals.css
```

Needs Node 20.19+ / 22.12+ (versions where `require(esm)` normally works).

- Change `next.config.ts` to use only `import type`, and the build passes.
- `next build` with Turbopack passes either way.
