# Makhana Buzz

A lightweight static product showcase built with HTML, CSS and JavaScript.

## Run locally

From this folder, start a static server:

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173` in a browser.

## Static deployment

Upload `index.html`, `style.css`, `app.js` and the complete `assets/` folder to the document root of a static host. No build step or backend is required.

## Site settings and content

- Update the contact address and future marketplace destinations in `SITE_CONFIG` near the top of `app.js`.
- Confirm the final approved nutrition label before publishing. The supplied references disagree on serving size, energy, carbohydrates, dietary fibre, fat and calcium; the page calls this out and omits those disputed values.
