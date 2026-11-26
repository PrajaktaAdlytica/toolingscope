# ToolingScope design and interaction verification

final result: passed

## Visual comparison

Compared the archive panel of the approved Workshop-to-Archive reference with the rendered homepage after the intro at 1280 × 720. The implemented version uses a larger display headline, supporting copy, full site navigation and independent calls to action. It retains the cream stationery, copper mark, sage comparison sheet, aligned drawings, graphite housing and steel assembly.

The first desktop comparison showed drawing detail before the tooling. The revised hero uses an original wide panorama centered on the steel mold, housing and copper slide, with the drawing sheets on either side. The final browser capture shows the housing at the first fold and the rest of the tool revealed as the visitor scrolls. Review cards, named source details and open states retained their contrast and labels at desktop and mobile widths.

## Browser checks

- Reached the full website from the local preview and operated the intro skip control.
- Confirmed Lenis activation, the sticky vertical tooling stage and the GSAP-pinned horizontal product sequence at desktop width.
- Opened the Three.js assembly, saw the WebGL scene, switched the tool view and confirmed the assembly control state.
- Opened the matched drawing and component cost source, recorded a reviewer decision and note, and saved the fictional $25,200 draft with the finish open.
- Exported the working JSON from the browser. The downloaded file included eight evidence sources, the saved working subtotal, an explicitly unpriced finish and no quote release.
- Opened the second fictional case, left it open and confirmed that it did not produce a working subtotal.
- Prepared a pilot form draft with fictional details. No external form submission was made.
- Verified a 390 px workbench viewport with no page-level horizontal overflow. Captured the selected component source and both reviewer outcomes.
- Confirmed that all 19 routes served the application and the intro video, brand assets and static example export resolved. Production build and the four Sites worker tests passed.

## Browser captures

- [Homepage](screenshots/homepage.jpg)
- [Desktop workbench at 1440 px](screenshots/workbench-1440.jpg)
- [Mobile source panel at 390 px](screenshots/workbench-390.jpg)
- [Mobile review at 390 px](screenshots/review-390.jpg)

The pilot and contact forms generate local drafts, the sign-in page is a concept interface, and local interaction events are not connected to a production analytics service.

## Section art and interaction polish

HousingRelay’s chapter captures keep the primary object clear against a calm matte surface. CropEvidence’s evidence chapter uses atmospheric edge detail behind legible cards. The ToolingScope pass takes both approaches into nine original workshop plates, including vellum, drafting prints, finish samples and dark steel. The intro and archive hero retain their established visual assets.

Hover treatments add a compact button sheen, slight icon rotation and modest card lift on fine pointers. Focus stays visible and all primary content is present without hover. Motion-specific treatments turn off for reduced motion. Decorative icons use the surrounding control’s text label.

References: [MDN hover media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover), [MDN reduced-motion media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion), [W3C content on hover or focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

## Homepage hero motion

Verified the 1280 px desktop scene pins at the intended navigation offset. Scrolling moves the registration line across the drawing and reveals the historical cost and new allowance in sequence. Opening the 3D model releases the pin and loads the canvas. Keyboard and touch access to the model toggle remains independent of animation. Reduced motion presents the settled scene.

Current pages and downloadable records identify sample data in their descriptive context. The former badge was removed from the opening film. Browser captures listed above document the earlier interface and are excluded from this release archive.

## Homepage-wide scroll choreography

Verified 13 motion regions in the desktop browser. The existing cinematic hero is followed by individually animated problem, workflow, products, evidence, review, use cases, feedback, evaluation, pricing, FAQ, closing and footer sections. Each uses Lenis and GSAP ScrollTrigger with its own copy, visual, card or row timing. The backdrop artwork remains stable while the foreground moves. Mobile reveals individual beats in reading order, and system reduced motion presents the complete static page.

The browser showed the pilot rows transition from their initial state to full opacity when reached and return to their initial state when scrolling back. After reaching the footer, all animated sections had settled to readable states, including the footer links. No browser errors were reported during the check.

## Media and backdrop refinement

Removed the scroll-driven background-position writes and the hero blend modes. Verified that the workflow's background position remains fixed while the model chapter advances. The foreground scroll timelines still cover all 13 homepage sections.

The opening film was rendered again from standalone workshop and archive imagery. Verified the desktop player's 1920 × 1080 stream and the 390 px phone layout's 900 × 1200 portrait stream. Larger source renders replaced the comparison, ledger and mold imagery. The repeated badge was removed from the live pages and film, and the downloadable review record retains sample context in its metadata.

## Toolroom Mark

- The shared header and footer use the detailed micrometer and mold insert with outlined lettering. The dark footer uses the ivory wordmark. Both cuts of the film use the same lockup with lettering adapted to the background.
- Checked the updated header at 1440 px and 390 px. The main links and evaluation button fit at the 1081 px and 1201 px desktop boundaries, and the menu opens and closes on mobile.
- Confirmed the browser selects the 1920 × 1080 desktop film and the 900 × 1200 phone film. Checked the light and dark title frames in both cuts. The scaled favicon ships as SVG with a multi-size ICO fallback.
- The production build and four Sites worker tests pass.

## GitHub release

- Clean install and Vite production build succeeded. All four Sites worker tests passed.
- Chromium rendered all 19 routes directly. Each route showed a page heading and both shared logo assets. The 12 approved SVGs matched the served files byte for byte. The ICO fallback also returned successfully.
- Checked the header and review at 1440 px and 390 px. The mobile menu navigated to Use Cases. Both versions of the intro decoded at their intended resolutions, and desktop pause, replay, skip, and live 3D assembly controls worked.
- Verified 13 homepage motion chapters with stable scroll backdrop positions, plus the reduced-motion layout. The browser reported no console errors or uncaught exceptions in the tested paths.
- Walked both demo cases from source evidence to reviewer decision and downloaded JSON. The accepted example saved a $25,200 working subtotal with the finish open. The incomplete case exported without a draft. Verified reload persistence, reset, and the buyer workspace permission display.
- Checked pilot and guided-demo drafts, the sign-in preview, and local analytics. Form inputs produced local downloads without network writes. Review exports explicitly identify the data as fictional and leave quote release with the toolmaker.
- The Vercel configuration uses the documented Vite SPA rewrite and serves `dist/client`. These checks ran on the local production build.
