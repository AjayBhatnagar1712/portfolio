# Validation

Checked locally on 17 December 2026 with Chromium and Playwright, using the static Python HTTP server.

- Eight complete project cards are visible. The first five match the résumé order: WashKrew, Rental Desk, TrustKeyper, DCAM Classes, Guru Vandan. Resume Screening Agent, Document Research Assistant, and Gesture Glide follow.
- The page contains no SDE 1, job-search, or opportunity-seeking copy. The main toolkit strip is Python, SQL, APIs, Docker, and AWS.
- Responsive layouts at widths 320, 375, 390, 640, 768, 1024, 1440, and 1920 pixels: no horizontal overflow.
- Desktop and mobile axe scans for WCAG 2 A/AA and WCAG 2.1 AA in both light and dark themes: zero detected violations. Automated scans do not replace a full accessibility audit.
- Theme switching and preference persistence after reload passed.
- Mobile navigation opens, closes after navigation, and returns focus to its trigger on Escape.
- Card links and direct hash URLs open their target engineering disclosure.
- Résumé download filename checked; SHA-256 matches the supplied PDF.
- Email copy succeeded; email links use `mailto:`.
- JavaScript disabled: all eight cards and navigation remain available.
- Reduced-motion preference disables smooth scrolling.
- Local links, anchors, assets, unique IDs, external-link protections, and one primary heading checked.
- No browser JavaScript errors or failed asset responses during the checks.
- JavaScript syntax and Git whitespace checks passed.

GitHub Pages publication is verified separately against the deployed files and Pages workflow result.
