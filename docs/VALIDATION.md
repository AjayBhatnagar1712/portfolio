# Validation

Checked locally on 17 December 2026 with Chromium and Playwright, using the static Python HTTP server.

- The original dark-green design, hero layout, navigation, and typography are restored.
- Five commercial products appear in résumé order: WashKrew, Rental Desk, TrustKeyper, DCAM Classes, Guru Vandan.
- Each commercial product has an explicit independently-developed ownership line, product scope, engineering responsibilities, and relevant links.
- Three Python application cards follow the products. All eight entries are visible without filters or JavaScript.
- Commercial positioning follows the owner’s statement. No revenue amounts or customer counts are invented.
- The page contains no SDE 1, opportunity-seeking copy, or OpenCV in the main toolkit strip.
- Responsive layouts at widths 320, 375, 390, 640, 768, 1024, 1440, and 1920 pixels: no horizontal overflow.
- Desktop and mobile axe scans for WCAG 2 A/AA and WCAG 2.1 AA: zero detected violations. Automated scans do not replace a full accessibility audit.
- Mobile navigation opens, closes after navigation, and handles Escape.
- Deep-linked engineering notes open their target disclosure.
- The résumé download filename is correct and its SHA-256 matches the supplied file.
- Local links, asset paths, unique IDs, external-link protections, and a single primary heading checked.
- Reduced-motion preference disables smooth scrolling.
- No browser JavaScript errors or failed asset responses during the checks.

GitHub Pages publication is verified separately against deployed files and the Pages workflow result.
