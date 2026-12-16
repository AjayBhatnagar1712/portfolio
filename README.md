# Ajay Bhatnagar — Software Engineer

A software engineering portfolio led by five independently developed commercial products, followed by three Python applications, professional experience, and a downloadable résumé.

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
| `assets/js/portfolio.js`                  | Mobile navigation, linked notes, and email copy                          |
| `assets/resume/Ajay_Bhatnagar_Resume.pdf` | Downloadable résumé                                                      |
| `assets/img/me.jpg`                       | Profile photo                                                            |
| `docs/CONTENT.md`                         | Content sources and maintenance notes                                    |

## Update content

- Edit project descriptions and skills directly in `index.html`.
- Five commercial-product case-study cards follow the supplied résumé: WashKrew, Rental Desk, TrustKeyper, DCAM Classes, and Guru Vandan.
- Three Python application cards follow the commercial products. All eight entries are visible without filters.
- Product-specific layout rules live in `assets/css/products.css`; the original overall design is retained in `assets/css/portfolio.css`.
- Replace the PDF at the existing path to keep download links stable.
- The canonical URL, social metadata, and `sitemap.xml` should change together if the hosting URL changes.
- Legacy template page URLs redirect to the relevant section of the portfolio.

## Deployment

The site is intended for the existing GitHub Pages deployment at the repository root. It has no runtime API keys, contact-form backend, CDN dependencies, or external font requests. `.nojekyll` enables direct static publishing.

When using branch-based publishing, set GitHub Pages to `main` / `/ (root)`. A push to the configured publishing branch triggers GitHub’s Pages deployment.

## Accessibility

Includes semantic landmarks, a skip link, native disclosure elements, announced copy results, a mobile menu with Escape handling, visible focus states, and reduced-motion styles. All eight project cards and navigation remain available without JavaScript. The interface uses a consistent dark-green palette.

## Contact

[Email](mailto:ajaybhatnagar1712@gmail.com) · [GitHub](https://github.com/AjayBhatnagar1712) · [LinkedIn](https://www.linkedin.com/in/ajay-bhatnagar-a17058257)

Legacy vendor and template assets retain their original license notices. The current homepage uses its own CSS and JavaScript.

## Design

The original dark-green layout is retained. Commercial products use restrained case-study cards describing product scope, engineering responsibilities, and independent development. The Python applications have their own section below.

The website uses system fonts and has no external font dependency. Commercial positioning and independent authorship follow the owner’s description of the products. No revenue amounts or customer counts are published.
