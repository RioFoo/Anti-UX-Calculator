<div align="center">

![TACTILE // 01 Banner](assets/banner.svg)

# TACTILE // 01 — Precision Anti-UX Calculator

**A dual-deck, hardware-inspired web calculator built for the *Worst UI Design Competition* — combining studio-grade industrial aesthetics with intentionally hostile interaction mechanics and 100% accurate math.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-34D399?style=for-the-badge&logo=github&logoColor=white)](https://riofoo.github.io/Difficult-webpage/)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic%20Markup-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#project-structure)
[![CSS3](https://img.shields.io/badge/CSS3-Dual%20Deck%20Grid-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#design-system)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111317)](#architecture--mechanics)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-34D399?style=for-the-badge)](#getting-started)
[![License: MIT](https://img.shields.io/badge/License-MIT-FF5722?style=for-the-badge)](LICENSE)

[Live Demo](https://riofoo.github.io/Difficult-webpage/) • [Overview](#overview) • [Interaction Rules](#interaction-rules) • [Architecture](#architecture--mechanics) • [Design System](#design-system) • [Getting Started](#getting-started) • [Project Structure](#project-structure)

</div>

---

## Overview

> [!NOTE]
> Most "bad UI" submissions rely on clashing colors and broken layouts. **TACTILE // 01** takes the opposite approach: it looks like a refined precision instrument, welcomes users with a clean quick-start modal, and quietly enforces four deterministic usability traps—while solving every valid expression accurately.

- **Zero external libraries or build steps** — pure HTML, CSS, and Vanilla JS.
- **Responsive dual-deck layout** — switches from a two-column hardware console to a single-column layout below `620px`.
- **Full arithmetic support** — handles decimals, leading negative numbers, chained operations, and divide-by-zero protection.

---

## Interaction Rules

| Feature | Rule | UX Twist |
| :--- | :--- | :--- |
| **Multi-Tap Digit Entry** | Click any digit `N` exactly **`N` times** to input it (`0` requires **10** clicks). | Progress counters are completely hidden. |
| **Silent Operator Shuffle** | `+`, `−`, `×`, and `÷` rotate positions every **2 seconds**. | No countdown or swap indicator is displayed. |
| **Evasive `AC` & `=`** | Stay stationary until the cursor approaches/clicks, then dodge for **5–12 seconds** (random). | Darts away until the timer unlocks the button. |
| **Start Challenge Intro** | Hides the calculator on load behind a challenge & rules briefing card. | Clicking **Start Challenge** triggers a ripple & reveal animation. |

---

## Architecture & Mechanics

### Evasive Button Lifecycle (`makeEvasive`)

```mermaid
stateDiagram-v2
    [*] --> Armed
    Armed --> Evading : pointerenter / pointerdown / click
    Evading --> Evading : Cursor approaches (jumps >= 75px)
    Evading --> Unlocked : Random 5s–12s timer expires
    Unlocked --> Armed : Confirmed click runs AC or =
```

### Key Implementation Details

- **Drop-Free Swapping (`swapOperators`)**: Operators mutate `dataset.op` and `textContent` in place rather than moving DOM nodes, so event listeners remain attached and clicks are never lost mid-swap.
- **Cursor-Triggered Evasion (`makeEvasive`)**: `AC` and `=` stay stationary until the cursor attempts to hover or click them (`pointerenter` / `pointerdown` / `click`), then jump at least `75px` away for a random `5s–12s` window.
- **Safe Evaluation (`solveExpression`)**: Trailing operators are stripped and expressions are validated against a strict numeric/operator pattern before computing results (formatted up to 8 decimal places, with `UNDEFINED` on division by zero).
- **Animated Challenge Launch (`launchChallenge`)**: `#main-console` stays hidden until the user clicks `#btn-start-challenge`, playing a ripple burst and reveal transition before starting the 2-second operator shuffle.

> [!TIP]
> You can adjust the swap interval (`2000` ms) or the evasion window (`5000 + Math.random() * 7000` ms) directly in `script.js`.

---

## Design System

| Role | Swatch | Hex | Usage |
| :--- | :---: | :--- | :--- |
| **Studio Backdrop** | ![#111317](https://img.shields.io/badge/-%23111317-111317?style=flat-square) | `#111317` | Radial dark background |
| **Console Chassis** | ![#EFEDE8](https://img.shields.io/badge/-%23EFEDE8-EFEDE8?style=flat-square) | `#EFEDE8` | Matte dual-deck housing & modal card |
| **OLED Screen** | ![#0D1014](https://img.shields.io/badge/-%230D1014-0D1014?style=flat-square) | `#0D1014` | High-contrast display panel |
| **Readout Ink** | ![#34D399](https://img.shields.io/badge/-%2334D399-34D399?style=flat-square) | `#34D399` | Tabular numerical output |
| **Primary Accent** | ![#FF5722](https://img.shields.io/badge/-%23FF5722-FF5722?style=flat-square) | `#FF5722` | `=` button & status LED |
| **Clear Action** | ![#B91C1C](https://img.shields.io/badge/-%23FEE2E2%20%2F%20%23B91C1C-FEE2E2?style=flat-square) | `#FEE2E2` / `#B91C1C` | `AC` clear button |

---

## Getting Started

### Run Locally

```bash
git clone https://github.com/RioFoo/Difficult-webpage.git
cd Difficult-webpage
```

Open `index.html` directly in your browser, or serve it locally:

```bash
python -m http.server 8000
# Open http://localhost:8000
```

---

## Project Structure

```text
Difficult-webpage/
├── assets/
│   └── banner.svg      # Vector header artwork
├── index.html          # Dual-deck HTML structure & quick-start modal
├── style.css           # Hardware console theme, responsive grid & animations
├── script.js           # Multi-tap logic, 2s swaps, 5–12s evasion & math engine
├── .gitignore          # OS and editor exclusions
├── .nojekyll           # Serves static files directly on GitHub Pages
├── LICENSE             # MIT License
└── README.md           # Project documentation
```

---

## License

Released under the [MIT License](LICENSE).
