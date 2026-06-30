# Relic — Digital Archive

A digital museum archive of African artifacts — masks, sculptures,
textiles, and ceremonial objects — viewable in a full-screen lightbox
with keyboard navigation.

Built as an original reimagining of the freeCodeCamp Lightbox Viewer
project.

## Live Demo

[View Live](https://simeonatarr231.github.io/relic)

---

## About

Relic presents twelve African artifacts as a digital museum collection.
Clicking any piece opens a full-screen viewer with a museum-placard
style information panel — name, origin, era, and a short curatorial
note. Arrow keys navigate between artifacts without closing the viewer,
and Escape or clicking outside the frame closes it.

The project was designed and built from scratch — original concept,
original museum-archive UI, original design system. The only thing
shared with the freeCodeCamp curriculum is the underlying JavaScript
objective: a full-screen overlay viewer with keyboard-driven navigation.

---

## Features

- Twelve documented African artifacts with name, origin, era, and note
- Full-screen lightbox overlay with smooth fade transition
- Keyboard navigation — Escape to close, arrow keys to move between items
- Click-outside-to-close on the overlay background
- Previous/next buttons disable correctly at the first and last artifact
- Body scroll locked while the lightbox is open
- Full light and dark mode
- Responsive grid down to mobile

---

## Built With

- HTML5 — semantic structure
- CSS3 — CSS Grid, fixed positioning, opacity transitions
- Vanilla JavaScript — event delegation, keyboard event handling,
  focus management, scroll locking
- Google Fonts — Cormorant, Inter

---

## JavaScript Concepts Practiced

- document-level keydown listening for global keyboard shortcuts
- event.key comparison for Escape and Arrow key detection
- Focus management with element.focus()
- Body scroll locking via overflow style manipulation
- Forced reflow for reliable CSS transition triggering
- event.target identity checking for click-outside-to-close
- State management with a single nullable index (activeIndex)
- Disabled button states at collection boundaries

---

## Project Structure
relic/
├── index.html      — semantic HTML structure, lightbox markup
├── style.css       — design tokens, reset, overlay styling
├── script.js       — data layer, grid render, lightbox logic
└── README.md       — project documentation

---

## Local Setup

```bash
git clone https://github.com/SimeonATarr231/relic.git
cd relic
```

Open `index.html` in your browser. No build tools or dependencies required.

---

## Designed & Built by [Simeon Aseon Tarr](https://github.com/SimeonATarr231)

© 2025 Tarr. All rights reserved.