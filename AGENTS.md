# AGENTS.md — ANodes

This file is the primary instruction document the AI agent reads on every turn. Keep it up to date as the project evolves: when files move, dependencies change, or new conventions are introduced, update the relevant section below.

## Reuse and modularity rules
- Before adding UI or feature code, search for existing pages, components, layouts, modules, hooks, services, utilities, and types.
- Pages should compose layouts, modules, and shared components; they should not own major reusable functionality.
- When a feature is used twice, extract it to a shared component, layout, hook, service, or module before adding the second usage.
- Treat requests to copy, mirror, or replicate as refactor requests: extract the source implementation, update the original call site, then add the new call site.
- Put customer-deployable product capabilities in `src/modules/<feature>/` with a public `index.ts`; add `manifest.ts` when routes, permissions, navigation, dependencies, or feature flags matter.
- For intranet/digital-workplace apps, headers/navigation belong in layouts or shared components; people search, information concierge, global search, document libraries, policies, news, events, approvals, and dashboard widgets belong in modules.

## Conventions
- ANodes is a static HTML/CSS/JavaScript app with a separately deployed Cloudflare sync Worker. Preserve the npm lockfile and the direct `index.html` entry point.
- `js/ruang-kerja.js` owns Catatan–Alkitab navigation and the 1,240 CSS px breakpoint (240 px references, 500 px notes, 460 px reader, 40 px gutters). Keep the existing `.app` roots as direct children of `body` for plugin compatibility; the single-page layout retains its 480 px maximum width. The desktop Istilah tab reuses a single movable Kamus content node. The Ayat Terkait tab consumes the workspace's active verse and shares the plugin's Bible-order sorting; the existing chain composer remains separate.
- The Alkitab plugin is enabled by default only when no plugin preferences are saved. When ready it opens alongside visible Catatan on wide screens without moving focus; narrow screens continue to start in Catatan.
- Standalone plugin pages use `ANodesRuang.bukaHalamanPlugin` and `tutupHalamanPlugin` to recover the originating pane(s), focus, and scroll. Keep intentional destinations such as sending a verse to Catatan separate from ordinary Back.
- Foundry Preview runs `npm run dev` with the platform-assigned `PORT`. `.cdf/preview.mts` keeps the sync marker off by default; `.cdf/sync-proxy.mts` forwards only the sync contract on explicit HTTPS test setup. Never expose server/Worker files or relay secrets. `js/sinkron.js` only syncs in a top-level HTTPS tab; `js/store.js` keeps the verified account's cache and queue separate from local profiles. The local email label is not authentication.
- TypeScript and Node type declarations are development-only dependencies for the strict Preview check (`npm run check`).
- The separately packaged Cloudflare sync Worker starts at `worker/src/index.ts`; its npm check, simulated OIDC/SQL tests, Wrangler dry-run, and activation boundaries are documented in `worker/README.md`. It uses a new `anodes_v1_*` Turso namespace and an explicit additive migration. Never deploy the historic Worker or run migrations against a live database without owner approval.

## Maintenance checklist for the agent
- The runtime auto-injects a fresh `<workspace_map>` every turn — do NOT hand-maintain a file tree here.
- When adding a new framework or runtime dependency, append it to **Stack**.
- Keep instructions concise — link to deeper docs rather than duplicating them.
