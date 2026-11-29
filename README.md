<div align="center">

# Allan Kerry — The Box of Bold Ideas

**A playful one-page portfolio where a chrome claw picks cardboard boxes out of a pile and opens them to reveal each section.**

[**▶ View the live site**](https://allankerry.github.io/claw-portfolio/)

![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-yellow?logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build-none-brightgreen)

![Desktop view of the portfolio](assets/screenshots/desktop.png)

</div>

## Table of contents

- [About](#about)
- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Customising the content](#customising-the-content)
- [Deployment](#deployment)
- [Accessibility](#accessibility)
- [Browser support](#browser-support)
- [Credits](#credits)
- [Contact](#contact)

## About

This is the portfolio of **Allan Kerry**, a web designer and developer. The page is built around one idea: seven printed cardboard boxes tumble in a pile in front of a huge **PORTFOLIO** word, and a chrome claw on a threaded rod picks whichever box you choose, lifts it to the top centre and opens its doors to show that section.

The look is inspired by playful ice-cream-box packaging: orange and off-white board, bold black type and little doodle stickers.

## Features

- **Seven CSS 3D boxes** built from real cuboids (no images), with fibre-noise texture, tape, doodle stickers and a brand stamp on the ends.
- **A claw with a full pick sequence:** it puts back the box it holds, glides to the new one, grips it, lifts it and swings the doors open.
- **Sharp text at any size:** boxes grow by animating registered CSS `@property` lengths (`--W`, `--H`, `--D`) instead of `scale()`.
- **Click queue:** clicks during a move are queued, so nothing gets lost.
- **Keyboard friendly:** every box front is a real button, and `Esc` brings back the PORTFOLIO box.
- **Responsive:** a dedicated phone layout with a restaged pile and a two-row navigation.
- **Zero dependencies:** plain HTML, CSS and vanilla JavaScript. No framework, no build step.

## Screenshots

| Desktop (1440 × 900) | Phone (390 × 844) |
| :---: | :---: |
| ![Desktop](assets/screenshots/desktop.png) | ![Phone](assets/screenshots/mobile.png) |

## Getting started

No installation is needed.

```bash
git clone https://github.com/{{OWNER}}/{{REPO}}.git
cd {{REPO}}
```

Then either open `index.html` in your browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

Fonts load from Fontshare and Google Fonts, so an internet connection is needed to see them. Offline, the page falls back to system fonts.

## Project structure

```
.
├── index.html            Navigation bar, stage and claw markup
├── css/
│   └── styles.css        Layout, 3D boxes, claw, content and responsive styles
├── js/
│   └── main.js           Box generation, pile layout, pick sequence, click queue
├── assets/
│   ├── noise.svg         Cardboard fibre texture
│   ├── favicon.svg
│   └── screenshots/      Images used in this README
├── deploy.sh             One-command publish to GitHub + GitHub Pages
└── README.md
```

## Customising the content

All section content lives in the `BOXES` array at the top of `js/main.js`. Edit the text there and reload.

- **Pile positions and tilts:** the `POS` table (desktop) and `PPOS` table (phones) hold `[x, y, rotateX, rotateY, rotateZ]` for each box, with `x` and `y` as fractions of the stage.
- **Colours and board textures:** the `--face` and `--side` variables in `css/styles.css`.
- **Open-door angle:** the `--open` variable on `.box`.

The five projects in **The Work** box are labelled as concept/demo projects, not client work. Update them if real commissioned work is added.

## Deployment

The site is static, so it runs on GitHub Pages as is. To publish or update it from the terminal (needs [Git](https://git-scm.com/) and the [GitHub CLI](https://cli.github.com/), signed in with `gh auth login`):

```bash
bash deploy.sh
```

The script asks for a repo name and commit message, then creates the repo, pushes, turns on GitHub Pages and prints the live URL. On later runs it just commits and pushes your changes.

## Accessibility

- Each box front is a real `<button>` with an `aria-label`.
- Content inside closed boxes is `inert`, and focus moves to the heading when a box opens.
- The claw and the backdrop word are `aria-hidden`.
- Animations are switched off for visitors with `prefers-reduced-motion`.

## Browser support

Built for current versions of Chrome, Edge, Safari and Firefox. It relies on CSS 3D transforms and registered custom properties (`@property`), so very old browsers won't animate the box sizes properly.

## Credits

- [Clash Display](https://www.fontshare.com/fonts/clash-display) and [Cabinet Grotesk](https://www.fontshare.com/fonts/cabinet-grotesk) from Fontshare.
- [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) from Google Fonts.

## Contact

Have a project or an idea you'd like to bring to life? Get in touch at [allankerry100@gmail.com](mailto:allankerry100@gmail.com).

---

© 2026 Allan Kerry. All rights reserved.
