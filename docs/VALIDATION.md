# Validation

Checked locally on 16 December 2026 with Chromium and Playwright, using the static Python HTTP server.

- Responsive layouts at widths 320, 375, 390, 640, 768, 1024, 1440, and 1920 pixels: no horizontal overflow.
- Desktop and mobile axe scans for WCAG 2 A/AA and WCAG 2.1 AA: zero detected violations after contrast corrections. Automated scans do not replace a full accessibility audit.
- Project filters: six total projects, four Python/AI projects, three product projects; WashKrew appears in both categories.
- Mobile navigation: open, close after navigation, and Escape return-to-trigger behavior passed.
- Engineering notes: card links and direct hash URLs open their target disclosure.
- Résumé: download filename checked; SHA-256 matches the supplied PDF.
- Contact: email copy succeeded; email links use `mailto:`.
- JavaScript disabled: all six cards and navigation remain available.
- Reduced-motion preference disables smooth scrolling.
- Local links, anchors, asset paths, unique IDs, and one primary heading checked.
- Public project-source and product links returned HTTP 200 at validation time.
- No browser JavaScript errors or failed asset responses during the checks.
- JavaScript syntax and Git whitespace checks passed.

Deployment verification requires repository write access. The local SSH identity did not have access to the target portfolio repository, and HTTPS Git credentials were unavailable. No remote branch was changed during validation.
