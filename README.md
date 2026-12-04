<div align="center">

![TACTILE // 01 Banner](assets/banner.svg)

# TACTILE // 01 — Difficult Webpage Calculator

**A sleek, hardware-inspired web calculator engineered to look effortless while actively resisting human input.**

[![HTML5](https://img.shields.io/badge/HTML5-Semantic%20Markup-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#project-structure)
[![CSS3](https://img.shields.io/badge/CSS3-Dual%20Deck%20UI-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#design-system)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111317)](#how-it-works)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-34D399?style=for-the-badge)](#getting-started)
[![License: MIT](https://img.shields.io/badge/License-MIT-FF5722?style=for-the-badge)](LICENSE)

</div>

---

> [!NOTE]
> Built for a **"Worst UI / Difficult Webpage" Design Competition**, **TACTILE // 01** pairs a clean industrial console aesthetic with deliberately frustrating, deterministic interaction rules—while still performing **100% accurate arithmetic**.

## ✨ Key Features

| Mechanic | Behavior | Visual Feedback |
| :--- | :--- | :--- |
| **Multi-Tap Digit Lock** | Clicking digit `N` requires **`N` clicks** to enter it (`5` = 5 clicks, `0` = 10 clicks). | Click counters are completely hidden. |
| **Silent Operator Rotation** | `+`, `−`, `×`, and `÷` shuffle positions automatically every **2 seconds**. | No countdown or swap timer is shown. |
| **Swapping Action Keys** | `AC` and `=` swap positions with each other every **2 seconds**. | Labels & functions trade places seamlessly. |
| **Evasive `AC` & `=` Keys** | Attempting to click `AC` or `=` triggers cursor evasion for **5–12 seconds** (random). | Smoothly darts out of reach until unlocked. |
| **Quick-Start Pop-up** | Opens an onboarding notice modal on page load explaining all rules. | Dismissible via CTA, `×`, backdrop, or `Esc`. |
| **Accurate Math Engine** | Supports decimals, leading negative numbers, chained ops, and divide-by-zero guards. | High-contrast OLED readout (`#34D399`). |

---

## 🎨 Design System

**TACTILE // 01** uses a high-contrast, hardware-console palette instead of cliché visual clutter—making the hostile UX feel like a real precision instrument:

| Token | Color | Hex | Usage |
| :--- | :---: | :--- | :--- |
| **Backdrop** | ⬛ Deep Slate | `#111317` | Radial studio background |
| **Chassis** | ⬜ Warm Stone | `#EFEDE8` | Matte dual-deck body |
| **OLED Screen** | ◼️ Obsidian | `#0D1014` | Expression & result display |
| **Display Ink** | 🟩 Mint | `#34D399` | Tabular numerical output |
| **Primary Accent** | 🟧 Safety Orange | `#FF5722` | `=` key & brand indicator |
| **Alert Key** | 🟥 Soft Crimson | `#FEE2E2` / `#B91C1C` | `AC` clear button |

---

## ⚙️ How It Works

1. **Read the Opening Notice**: When `index.html` opens, a modal summarizes the interaction rules.
2. **Enter Digits**: Click each digit button `N` times (`1` = 1 click, `2` = 2 clicks, ..., `9` = 9 clicks, `0` = 10 clicks). Progress is tracked silently per key.
3. **Catch an Operator**: `+`, `−`, `×`, and `÷` rotate in place every `2000ms` without dropping clicks.
4. **Outlast `AC` or `=`**: Hovering or clicking `AC` or `=` starts a random `5s–12s` evasion window where the button dodges your pointer. Once the timer expires, it rests in place so you can click it.

> [!TIP]
> Because `swapControls()` updates operator attributes in place and swaps `AC` / `=` via CSS `order`, button event listeners never detach mid-click.

---

## 🚀 Getting Started

No build tools, package managers, or backend servers required.

### Option 1: Open Directly
1. Clone the repository:
   ```bash
   git clone https://github.com/RioFoo/Difficult-webpage.git
   cd Difficult-webpage
   ```
2. Open `index.html` directly in any modern browser.

### Option 2: Run a Local Static Server
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## 📁 Project Structure

```text
Difficult-webpage/
├── assets/
│   └── banner.svg      # Vector header artwork for documentation
├── index.html          # Semantic HTML layout and quick-start modal
├── style.css           # Dual-deck console theme and modal styles
├── script.js           # Multi-tap, swapping, evasion, and math logic
├── LICENSE             # MIT License
├── .gitignore          # Standard OS & editor ignores
└── README.md           # Project documentation
```

---

## 📄 License

Distributed under the [MIT License](LICENSE).
