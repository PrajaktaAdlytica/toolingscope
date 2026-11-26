# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## ToolingScope design direction

Use Precision Workshop for the opening film and Estimator’s Archive for the rest of the site. Keep original tool models and illustrations alongside the copy they explain. Use Lenis with GSAP ScrollTrigger for cinematic directional reveals, vertical model storytelling, and horizontal comparison. Respect reduced motion and keep review controls independently operable. Keep the two case records fictional and preserve source labels, open items, and explicit reviewer authority.

Use the detailed Toolroom Mark micrometer in the ToolingScope wordmark, including the site header, footer and both cuts of the opening film. Keep its engraved scale, knurled grip, metal finishes and mold insert visible. Use the simpler tool silhouette for the browser favicon.
