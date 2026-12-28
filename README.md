# dioss.org

The website [dioss.org](https://dioss.org) shows the open source projects of [Developer Insider](https://developerinsider.co).

It's one static page. There's nothing to install or build.

| File | What it's for |
|---|---|
| `docs/index.html` | The page with all projects |
| `docs/style.css` | The look, in light and dark |
| `docs/script.js` | The button for light and dark |
| `docs/404.html` | The page for addresses that don't exist |
| `docs/CNAME` | The address of the website, for GitHub Pages |
| `scripts/update-numbers.py` | Puts the current stars and downloads into the page |
| `.github/workflows/publish.yml` | Runs that script every day and publishes the page |

## See it on your computer

```bash
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Add a project

1. In `docs/index.html`, copy one `<li>` of the topic it belongs to.
2. Change the links, the texts and `data-repo`.
3. Choose an icon from `docs/images/icons.svg`, or add another one from [Material Design Icons](https://pictogrammers.com/library/mdi/) there as a new `<symbol>`.

A project with downloads has both numbers, like Turbo C++. All others only have the stars.

A project with its own website gets a card at the top instead. Copy one `<article>` for it. The picture is 1120 × 560.

## Stars and downloads

An Action reads them from GitHub every day and puts them into the page, so the website is often newer than the file here. This is what it counts as downloads:

- **Tuya Local Key and Beszel:** their container images. Both projects count them every day for the badge in their README, and save the number on their branch `badges`.
- **All others:** the files of all releases together.

If GitHub doesn't give a number, the last one stays on the website. The run fails then, and GitHub sends an email.

To bring the numbers in the file up to date, run `python3 scripts/update-numbers.py`.

## How it goes online

Change the page on `main`. With every push, and once a day, the Action saves the finished page on the branch `gh-pages`, and GitHub Pages publishes it from there. The Action replaces that branch every time, so changes made there get lost.

## What it uses

- The font [Figtree](https://github.com/erikdkennedy/figtree), SIL Open Font License, with the text in `docs/fonts/OFL.txt`
- [Material Design Icons](https://pictogrammers.com/library/mdi/) by Pictogrammers, Apache License 2.0
- The logo of [Beszel](https://github.com/henrygd/beszel), MIT License, with the notice in the file

The logo of Developer Insider isn't free to use for other products or companies.
