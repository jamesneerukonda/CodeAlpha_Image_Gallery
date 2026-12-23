# CodeAlpha Image Gallery

A responsive, dependency-free photography gallery built with HTML, CSS, and JavaScript.

## Project structure

```text
.
├── .github/workflows/pages.yml
├── assets/
│   ├── css/style.css
│   ├── images/
│   └── js/script.js
├── index.html
└── README.md
```

## Run locally

From the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Validate

```bash
node --check assets/js/script.js
npx html-validate index.html
```
