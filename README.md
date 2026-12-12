# yunyli.github.io

Static personal academic site: plain HTML, CSS and JS with no build step.

```
index.html          all sections (About, Research, Experience, Publications, Teaching, CV, Contact)
css/styles.css      design tokens at the top (:root): colors, fonts, spacing
js/main.js          mobile menu, scroll highlighting, publication filters, reveal motion
assets/img/         web-sized photos
assets/Yunyi_Li_CV.pdf
```

## Preview locally

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Publish on GitHub Pages

1. In your `yunyli.github.io` repository, replace the old Jekyll/al-folio files with the contents of this folder (keep `.git`).
2. Make sure the hidden `.nojekyll` file (already in this folder) is copied too. It tells GitHub to serve the files as they are.
3. Commit and push. The site updates at https://yunyli.github.io within a minute or two.

## Common edits

- **Add a publication:** copy a `<li class="pub">` block in `index.html`. Set `data-year` and set `data-type` to any of `journal`, `conference` and `first`.
- **Update the CV:** replace `assets/Yunyi_Li_CV.pdf`, keeping the same file name.
- **Change colors:** edit `--teal`, `--paper` and the other tokens at the top of `css/styles.css`.
