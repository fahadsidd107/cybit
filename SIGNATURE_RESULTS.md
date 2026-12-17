# Signature rendering checks, 15 December 2026

Components in components/Board.tsx, components/Core.tsx and components/Core.module.css cover contract §§4–6. Run `node scripts/signature.cjs` with the app running on port 3117 or set CYBIT_URL to the local homepage. The script starts a fresh Playwright Chrome process using SwiftShader and writes screenshots and observations to evidence/signature/final. Review the JSON and screenshots, including the error field. The script records observations and does not certify contrast or a passing phase.

## Observed

- Isolated mounted React components in Chrome at 1250 × 750 and 390 × 750 rendered the extruded mark, three physical pin layers, illuminated rails and responsive circuitry. After moving the camera back, the mode controls cleared the lower edge of the processor. See evidence/signature/isolated. These images use a temporary typography harness and do not represent the final homepage.
- Integrated Next development server in Chrome 158.0.8127.108 on macOS returned 200 for the homepage. Early captures preceded hydration. Playwright temporarily modified caret styles during hydration. The revised script waits for Three readiness and retains default caret styles.
- After hydration, the integrated session registered 17 activation events and 176 six-argument radial gradients with the configured 210 CSS pixel radius, including mobile touch and scroll. Repair, Evolve and Blueprint buttons reported pressed. The first Create click preceded hydration. The board continued after losing its WebGL context. The first run logged a passive preventDefault warning. The context-loss listener now permits cancellation. See evidence/signature/dev.
- The initial 1366 and 390 views overflowed by 37 and 10 pixels. Replaced the oversized glow inset and added a CSS-embedded exact logo for first paint. The public layout also changed. Retest required.
- The initial integrated route change timed out after 45 seconds. The retry was interrupted when development stopped for the production build. Neither run establishes full integrated Three rendering. The first integrated run used the layered fallback while the Three chunk loaded.

## Still open

Repeat the signature script against the production build. Inspect the integrated Core, moving and stationary activation, dissipation, both themes, all mode transitions, interaction after context loss, navigation continuity and viewport widths. Measure hover contrast and performance, test visibility suspension, verify recovery after WebGL restoration, and exercise assistive technology. No full visual phase is signed off here.
