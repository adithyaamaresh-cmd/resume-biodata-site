# Adithya Amaresha — Multi-Page Resume & Bio-data Website

A clean, responsive multi-page static website containing a **Home Overview**, **Resume**, and **Bio-data** built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery** — ready to host directly on **GitHub Pages**.

## Pages

- `index.html` — Home overview with profile summary, contact links, featured project cards, and page navigation.
- `resume.html` — Full academic & technical resume with interactive jQuery category filtering for Technical Skills and print-ready PDF styling.
- `biodata.html` — Structured personal Bio-data table with editable placeholders persisted in browser `localStorage`, plus a formal declaration & signature layout.

## Features

- **Multi-Page Navigation**: Consistent responsive navbar with mobile toggle.
- **Light & Dark Theme**: Persistent theme preference across all pages using `localStorage`.
- **Interactive Skills Filter**: Filter technical skills on `resume.html` by Languages, Web & Backend, Databases & Geospatial, or Other.
- **Editable Bio-data Placeholders**: Click **Customize Placeholders** on `biodata.html` to update personal fields (DOB, Parents' Names, Languages, Permanent Address, Hobbies, Date) in the browser before printing.
- **Print / Save as PDF**: Dedicated `@media print` rules on `resume.html` and `biodata.html` for clean single-page PDF output.

## Hosting on GitHub Pages

1. Create a new empty repository on GitHub (e.g., `resume-biodata-site`).
2. Push this folder to GitHub:
   ```bash
   git remote add origin https://github.com/adithyaamaresh-cmd/resume-biodata-site.git
   git push -u origin main
   ```
3. In the GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. After 1–2 minutes, access your live site at:
   `https://adithyaamaresh-cmd.github.io/resume-biodata-site/`
Refreshing GitHub Pages deployment.
