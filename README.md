# Christian Haugen — personal site

A small static personal site built with plain HTML, CSS, and JavaScript. It has no build step and no dependencies, so it can be served directly by GitHub Pages.

## Pages

- `index.html` — home / start here
- `about.html` — about me, photos, interests
- `work.html` — what I've done
- `making.html` — what I'm working on
- `gallery.html` — photo gallery
- `travel.html` — trips
- `resume.html` — resume page
- `resume.pdf` — print-ready PDF of the resume

## View it locally

From this folder:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You can also open `index.html` directly in a browser.

## Updating

Edit the HTML/CSS in this folder. Keep full-resolution originals outside this repo and put web-sized copies in `img/`. The dark/light choice is saved in the browser.

`.nojekyll` is included so GitHub Pages serves the files as-is.