# 💐 Flowers for Someone — FLOWERS-FADHIL

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A small gift website for someone special: a blooming flower garden, a letter typed slowly inside an envelope, a playable song, and a polaroid memory gallery. Everything is built with HTML, CSS/SCSS, and vanilla JavaScript — no framework, no build step, and ready to open directly in a browser.

## Highlights

- **Five-page story flow** — `index → flower → surat → musik → kenangan`, with linked navigation buttons.
- **Blooming flower garden** — flowers, leaves, and grass grow with staged CSS animations, complete with flying butterflies and falling petals (`flower.html`, `css/style.css`).
- **Animated title** — the letters of "I Have Something" appear one by one on the landing page, followed by the "I ♥ U" title on the flower page.
- **Interactive envelope & letter** — the envelope can be clicked (or opened with Enter/Space), then the letter is typed character by character with confetti (`js/surat.js`, `js/confetti.js`).
- **Music player** — play/pause button, clickable progress bar to seek through the song, elapsed duration, and falling notes (`js/musik.js`).
- **Polaroid gallery** — tilted photo cards that appear one by one on scroll using `IntersectionObserver` (`js/kenangan.js`).
- **Petal & star rain** — background particles are generated randomly on each page (`js/petals.js`).
- **Click hearts** — clicking anywhere spawns small ❤️ hearts that fade out (`js/hearts.js`).
- **No dependencies** — static files only; no `npm install` or build step needed.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 + SCSS (Sass) |
| Interactivity | Vanilla JavaScript (ES5/ES6, no libraries) |
| Animation | CSS keyframes, transitions, `IntersectionObserver` |
| Fonts | Google Fonts — Great Vibes & Poppins |
| Deploy | GitHub Pages (GitHub Actions) |

## Getting Started

### Prerequisites

- A modern browser (Chrome, Edge, Firefox, or Safari).
- Optional, to run via a local server: Python 3, Node.js, or the Live Server extension in VS Code.

### Installation

```bash
git clone [https://github.com/fadhilfaith48/FLOWERS-FADHIL.git](https://github.com/fadhilfaith48/FLOWERS-FADHIL.git)
cd FLOWERS-FADHIL
