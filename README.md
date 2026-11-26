# ToolingScope

ToolingScope is a 19-route concept website for injection mold tooling estimates. Precision Workshop supplies the cinematic intro. Estimator’s Archive supplies the main site, with original imagery, interactive tool geometry, and directional scroll motion.

## Run

```sh
npm ci
npm run dev
```

The Vite server prints the local URL. For a production build, use `npm run build` followed by `npm run preview`. The client output is `dist/client`. Use `npm run test:sites` to check the Sites worker and packaging.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import `PrajaktaAdlytica/toolingscope` from GitHub.
2. Use the repository root and the **Vite** framework preset. The checked-in `vercel.json` sets the install command to `npm ci`, build command to `npm run build`, and output directory to `dist/client`. It also enables direct links to client-side routes.
3. Leave environment variables empty and select **Deploy**. Check `/`, `/demo`, and `/platform/comparable-jobs` on the generated URL, including a reload on each deep link.
4. To use a custom domain, choose **Settings → Domains**, add a domain you control, and apply the DNS records Vercel displays.

See [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) and [Vercel for GitHub](https://vercel.com/docs/git/vercel-for-github).

## Brand assets

The [SVG kit](public/assets/brand/README.md) includes horizontal and stacked logos, the detailed emblem, standalone icons and favicon variants.

## What works

- The intro plays once per browser session, with Pause, Replay and Skip. Motion follows system preferences.
- Three.js loads on demand for the mold assembly and paired housings. Rotate, choose a standard view, open the assembly or align the pair.
- Lenis and GSAP ScrollTrigger drive the sticky desktop chapter, horizontal suite section and directional reveals. Mobile uses a native horizontal card strip.
- The workbench exposes two fictional cases, source versions and dates, local toolmaker decisions, notes, a draft subtotal, reset and JSON export. The toolmaker retains quote authority in the example.
- Pilot and contact forms prepare downloadable preview drafts locally. Sign-in presents the available concept workspace. No communications or account sessions are initiated.

## Routes

`/`, `/platform` and its four module pages, `/use-cases`, `/pricing`, `/demo`, `/demo/buyer-workspace`, `/pilot`, `/resources/evaluation-scorecard`, `/resources/sources`, `/trust`, `/about`, `/contact`, `/sign-in`, `/privacy`, and `/terms`.

Original media, the fictional fixture and downloaded example are bundled. The workspace works on simulated data. The app uses browser-session storage for review state and coarse interaction events. The site does not connect to a production backend or analytics service. See [design QA](design-qa.md) for verification results.
