# Kismat Poudel | Portfolio

Personal portfolio site: [kismatpoudel.com.np](https://kismatpoudel.com.np)

Built with React, Vite and Tailwind CSS. It has a dark/light theme, and the contact form sends through EmailJS.

## Sections

Hero · About & skills · Projects · Certifications & achievements · Experience · Contact

## Run locally

```bash
npm install
npm run dev      # dev server
npm run build    # production build in dist/
npm run lint     # oxlint
```

## Editing content

Each section's content is a plain array at the top of its component in `src/components/`:

- `Projects.jsx`: projects (images go in `public/images/`; set `image: null` for a text placeholder)
- `Experience.jsx`: work history
- `Certifications.jsx`: certifications and achievements
- `About.jsx`: skills and stats

The downloadable CV is `public/CV_Kismat_Poudel.pdf`.
