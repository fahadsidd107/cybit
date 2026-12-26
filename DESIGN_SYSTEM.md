# CYBIT visual system

Use the approved paths in app/icon.svg. The brand is violet #A855F7 and orange #FF7A18. Preserve third-party colors. Graphite surfaces use #050507, #09090F and #14131C. Display text uses Space Grotesk, reading text uses Inter, and instrumentation uses JetBrains Mono. The public layout hosts the persistent Board, with separate roots for Studio and portal.

Keep HTML text selectable and place electrical contrast protection on the canvas. A pointer should expose copper traces, integrated circuits and moving pulses. The Core should show physical clearance between floating packages at rest. Test all four states and forced context loss with scripts/signature.cjs. Use manual play and pause on the ticker and independent opt-in audio. Preserve keyboard access, touch scrolling and light mode. Consult VISUAL_CORRECTION.md for acceptance criteria.

## Motherboard · Checkpoint 02

The persistent public Board uses a deterministic 55 CSS pixel routing cell with jittered junctions, two to four copper lanes, staggered 12–26 px graphite packages and 4–5 px pin lengths. The 210 px default activation radius comes from Studio. The shader composites a drifting lower copper layer and a restrained reflection. The Canvas surface keeps the graph, chips and travelling signals available independently of WebGL. Use violet and orange for transmission, white only for the hottest tips. Sound remains tied to circuit injection and uses the existing independent opt-in controls.

Check the board in empty space, over copy and after a route change. Verify the idle, moving, stationary and pointer-exit counters in evidence/motherboard/checks.json. Use scripts/visual-audit.mjs for sampled text contrast. Do not infer motion from one frame.

## Hero input modes

Mount both decorative board canvases only above 800 CSS pixels with a hovering fine primary pointer. Touch scrolling and taps never inject electricity. The mobile dark homepage uses a single black page surface. Keep light mode and the independent Engineering Core intact. On desktop, mask copper and signals together near the pointer. Hide the board in the hero on exit. See evidence/hero for current reference captures, superseding older mobile board examples.

## Brand assets and controls

The original paths in app/icon.svg are the reference for the two-color mark and the extruded mark in the Engineering Core. The dark and light horizontal exports target their named backgrounds. For a wordmark that follows the system color scheme use horizontal.svg. Use mono.svg inline to inherit the parent text color. The standalone animated.svg plays once. The header and footer play a short stroke on hover or keyboard focus with a 320 ms offset between the two paths. Reduced motion keeps the mark still.

Run `npm run test:design` against the local full preview with default Studio branding. Review evidence/design for the logo sheet and the capability cards at 1440 and 390 CSS pixels. The automated accessibility scan covers link naming and detectable color contrast issues on the brand, hero actions and tile links. It cannot certify contrast against every animated or transparent surface.

## Sound and playback

Both channels start off. Only an explicit channel activation or Resume audio starts playback in a new session. Sliders show percentages and retain their settings. The master control scales both channels, music scales the ambient bed, and ticks scales the short triangle envelope. Saved preferences are constrained to booleans and 0–100 levels.

A tick needs a newly injected moving current. A 240 ms audio-clock interval limits repeats. The touch layout has no circuit layer and therefore no pointer-generated ticks. Reduced motion skips current-triggered ticks. Global mute, zero audible channels and a hidden document suspend playback. A visible document resumes only an already activated, audible session. The mobile Resume audio button is separate from the desktop project CTA.
