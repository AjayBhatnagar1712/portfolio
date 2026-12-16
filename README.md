# Ajay Bhatnagar — Software Engineer

A software engineering portfolio with eight project cards, Python and backend work, professional experience, and a downloadable résumé.

**[View the portfolio](https://ajaybhatnagar1712.github.io/portfolio/)**

## Run locally

No build tools, framework, or package installation are required.

```sh
python -m http.server 4173
```

Open `http://localhost:4173`. The site also works as static files. All asset paths are relative so it can be hosted under GitHub Pages’ `/portfolio/` path.

## Structure

| File                                      | Purpose                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| `index.html`                              | Searchable content, project cards, experience, skills, and contact links |
| `assets/css/portfolio.css`                | Responsive layout, reduced-motion support, and print styles              |
| `assets/js/portfolio.js`                  | Mobile navigation, theme preference, linked notes, and email copy        |
| `assets/resume/Ajay_Bhatnagar_Resume.pdf` | Downloadable résumé                                                      |
| `assets/img/me.jpg`                       | Profile photo                                                            |
| `docs/CONTENT.md`                         | Content sources and maintenance notes                                    |

## Update content

- Edit project descriptions and skills directly in `index.html`.
- All eight project cards are visible by default. The first five follow the supplied résumé: WashKrew, Rental Desk, TrustKeyper, DCAM Classes, and Guru Vandan.
- Additional Python applications follow the product cards. Keep visual sequence numbers and the project count synchronized when changing the list.
- Replace the PDF at the existing path to keep download links stable.
- The canonical URL, social metadata, and `sitemap.xml` should change together if the hosting URL changes.
- Legacy template page URLs redirect to the relevant section of the portfolio.

## Deployment

The site is intended for the existing GitHub Pages deployment at the repository root. It has no runtime API keys, contact-form backend, CDN dependencies, or external font requests. `.nojekyll` enables direct static publishing.

When using branch-based publishing, set GitHub Pages to `main` / `/ (root)`. A push to the configured publishing branch triggers GitHub’s Pages deployment.

## Accessibility

Includes semantic landmarks, a skip link, native disclosure elements, announced copy results, a mobile menu with Escape handling, visible focus states, and reduced-motion styles. All eight project cards and navigation remain available without JavaScript. The theme follows the system preference until an explicit choice is saved locally.

## Contact

[Email](mailto:ajaybhatnagar1712@gmail.com) · [GitHub](https://github.com/AjayBhatnagar1712) · [LinkedIn](https://www.linkedin.com/in/ajay-bhatnagar-a17058257)

Legacy vendor and template assets retain their original license notices. The current homepage uses its own CSS and JavaScript.

## Design and typography

An original editorial layout with a portrait-led introduction, consistent project cards, generous spacing, and light/dark themes. Navigation and information hierarchy were informed by [Brittany Chiang’s portfolio](https://brittanychiang.com/); no source code, copy, or design assets were reused.

Manrope is hosted locally under the [SIL Open Font License](assets/fonts/OFL-Manrope.txt). Its source is the [Google Fonts Manrope directory](https://github.com/google/fonts/tree/main/ofl/manrope).
