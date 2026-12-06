# itsakk.github.io (v2)

Static personal site. No build step, no dependencies.

```
index.html          all content (intro, publications, news, experience)
assets/style.css    colors are the variables at the top (dark mode follows the system setting)
assets/main.js      dark/light toggle, BibTeX toggle + copy, "show all news", active nav link
assets/cv.pdf       CV linked from the top bar and the intro
images/papers/      paper figures (about 1100px wide is enough)
```

Preview locally: `python3 -m http.server` and open http://localhost:8000.

**Add a paper:** copy an `<article class="pub">` block into the right year group in `index.html`.
Put your name in `<b>`. Add `venue--main` for main conferences, `venue--star` for Spotlight/Oral.

**Add news:** add an `<li>` at the top of `#news-list` (`class="is-new"` colors the date).
The first 5 show by default.

**CV:** the source is `cv/cv.tex`. Rebuild with
`cd cv && latexmk -pdf cv.tex && cp cv.pdf ../assets/cv.pdf` (or upload `cv.tex` to Overleaf).
