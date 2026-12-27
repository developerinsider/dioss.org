# dioss.org

The website [dioss.org](https://dioss.org) shows the open source projects of [Developer Insider](https://developerinsider.co).

It's one static page. There's nothing to install or build.

| File | What it's for |
|---|---|
| `docs/index.html` | The page with all projects |
| `docs/style.css` | The look, in light and dark |
| `docs/script.js` | The button for light and dark, and the current number of stars |
| `docs/404.html` | The page for addresses that don't exist |
| `docs/CNAME` | The address of the website, for GitHub Pages |

## See it on your computer

```bash
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Add a project

1. In `docs/index.html`, copy one `<li>` of the topic it belongs to.
2. Change the links, the texts and `data-repo`.
3. Choose an icon from `docs/images/icons.svg`, or add another one from [Material Design Icons](https://pictogrammers.com/library/mdi/) there as a new `<symbol>`.

The number of stars in the file only shows until GitHub has answered. A browser asks GitHub once a day.

## How it goes online

GitHub Pages publishes the folder `docs` with every push to `main`.

## What it uses

- The font [Figtree](https://github.com/erikdkennedy/figtree), SIL Open Font License, with the text in `docs/fonts/OFL.txt`
- [Material Design Icons](https://pictogrammers.com/library/mdi/) by Pictogrammers, Apache License 2.0
- The logo of [Beszel](https://github.com/henrygd/beszel), MIT License, with the notice in the file

The logo of Developer Insider isn't free to use for other products or companies.
