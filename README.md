# Ajay Bhatnagar — Software Engineer

A Python-focused engineering portfolio with product case studies, public source links, professional experience, and a downloadable résumé.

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
| `assets/js/portfolio.js`                  | Mobile navigation, project filters, linked notes, and email copy         |
| `assets/resume/Ajay_Bhatnagar_Resume.pdf` | Downloadable résumé                                                      |
| `assets/img/me.jpg`                       | Profile photo                                                            |
| `docs/CONTENT.md`                         | Content sources and maintenance notes                                    |

## Update content

- Edit project descriptions and skills directly in `index.html`.
- Project filters use each card’s `data-category` values. Update filter counts when adding or removing cards. WashKrew belongs to both categories.
- Replace the PDF at the existing path to keep download links stable.
- The canonical URL, social metadata, and `sitemap.xml` should change together if the hosting URL changes.
- Legacy template page URLs redirect to the relevant section of the portfolio.

## Deployment

The site is intended for the existing GitHub Pages deployment at the repository root. It has no runtime API keys, contact-form backend, CDN dependencies, or external font requests. `.nojekyll` enables direct static publishing.

When using branch-based publishing, set GitHub Pages to `main` / `/ (root)`. A push to the configured publishing branch triggers GitHub’s Pages deployment.

## Accessibility

Includes semantic landmarks, a skip link, keyboard-accessible project filters and native disclosure elements, announced filter/copy results, a mobile menu with Escape handling, visible focus states, and reduced-motion styles. All portfolio content remains readable without JavaScript.

## Contact

[Email](mailto:ajaybhatnagar1712@gmail.com) · [GitHub](https://github.com/AjayBhatnagar1712) · [LinkedIn](https://www.linkedin.com/in/ajay-bhatnagar-a17058257)

Legacy vendor and template assets retain their original license notices. The current homepage uses its own CSS and JavaScript.
