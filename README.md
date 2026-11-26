# Sudip Thapa’s portfolio

A static portfolio built with HTML, CSS, and vanilla JavaScript. The animated landing page at `index.html` links to the main portfolio at `html/index.html`.

## Preview locally

Run this from the repository root with Python 3 installed.

```sh
python -m http.server 8000
```

Open [the local preview](http://localhost:8000). The portfolio pages share `css/style.css` and `javascript/script.js`. The contact page can prepare an email draft for the visitor to send using their own email app.

## Deployment

The GitHub Actions workflow packages the static site and deploys it to GitHub Pages when changes are pushed to `main`. The site is available at [sudipthapa9.com.np](https://www.sudipthapa9.com.np/).
