# 🌺 Plantipedia

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**Plantipedia** is an online botanical encyclopedia dedicated to exploring the diversity of the plant kingdom. From familiar garden flowers to tropical fruit trees and succulents, it presents plant morphology, scientific classification, habitats, ecology, uses, and cultivation care in an organized, searchable, and responsive web experience.

---

## 🌐 Live Demo

🔗 **[Explore Plantipedia Live](https://rayaantasnim.github.io/plantipedia-clone/)**

---

## ✨ Key Features

- **🔍 Intelligent Plant Search (`PlantSearch`):**
  - Live autocomplete suggestions dropdown (`role="listbox"`) with Unicode/diacritic normalization (`NFD`).
  - Weighted relevance scoring across **common names**, **scientific names**, **categories**, and **synonyms / regional names** (exact match, prefix, substring, and word-prefix matching).
  - Full keyboard navigation (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`), accessible status announcements (`aria-live="polite"`), and quick-try example chips (*Rose*, *Mango*, *Sunflower*).
- **📚 Centralized Plant Database (`PlantDatabase`):**
  - Catalogs **107 plant species** in `script.js` with scientific names, synonyms, botanical categories, descriptions, and page links.
- **🌿 41 Detailed Plant Encyclopedia Pages (`/plants/`):**
  - Dedicated article pages covering *Introduction*, *Botanical description*, *Scientific classification*, *Habitat and distribution*, *Ecology and pollination*, *Uses and importance*, *Cultivation and care*, and *Interesting facts*.
  - Each article includes a linked **Table of Contents**, highlighted *Taxonomic note* / *Growing tip* callout boxes, and a sticky **Botanical Profile** sidebar card (`.plant-infobox`).
- **🗂️ Featured Grid & Category Architecture (`PlantCards` & `PlantCategories`):**
  - Homepage showcase highlighting 6 featured plants (*Ixora*, *Mango*, *Marigold*, *Periwinkle*, *Rose*, *Sunflower*), with built-in JS support for automatic card rendering (`data-auto-render="true"`) and category filtering (`[data-plant-category]`).
  - Overview sections for 6 major plant groups (*Flowering Plants*, *Trees*, *Herbs & Shrubs*, *Fruit Plants*, *Succulents*, *Climbers & Creepers*) and 4 core botany topics (*Botanical Classification*, *Plant Morphology*, *Habitat & Distribution*, *Ecology & Evolution*).
- **📱 Responsive UI & Accessibility (`PlantNavigation` & `PlantAnimations`):**
  - Dark emerald glassmorphic aesthetic powered by CSS custom properties, Grid, Flexbox, and `backdrop-filter`.
  - Automatically generated mobile hamburger menu (`PlantNavigation`), `IntersectionObserver` scroll-reveal animations (`PlantAnimations`), `:focus-visible` keyboard outlines, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5 (semantic structure, ARIA accessibility attributes, OpenGraph & SEO meta tags), CSS3 (custom properties, CSS Grid & Flexbox, keyframe animations, responsive breakpoints), Vanilla JavaScript (ES6+, `IntersectionObserver` API)
- **Local Server Runtime:** Node.js & Express (`server.js`, `package.json`) serving static assets on port `3000` with case-normalized `/Plants/` routing for Linux environments

---

## 📁 Project Structure

```text
plantipedia-clone/
├── index.html              # Main landing page (hero search, featured plants, categories, botany overview, footer)
├── style.css               # Global dark-botanical stylesheet, layout grids, responsive breakpoints, and animations
├── script.js               # PlantDatabase (107 entries), search engine, card generator, category filter & mobile nav
├── server.js               # Express static server configured for port 3000 (normalizes /Plants/ -> /plants/)
├── package.json            # Node.js project manifest with Express dependency and dev/start/build scripts
├── README.md               # Project documentation
└── plants/                 # 41 individual botanical encyclopedia article pages
    ├── avocado.html        ├── banana.html         ├── bougainvillea.html
    ├── chrysanthemum.html  ├── coconut.html        ├── cosmos.html
    ├── dahlia.html         ├── date-palm.html      ├── dragon-fruit.html
    ├── geranium.html       ├── grape.html          ├── guava.html
    ├── hibiscus.html       ├── ixora.html          ├── jackfruit.html
    ├── jasmine.html        ├── lavender.html       ├── lemon.html
    ├── lily.html           ├── lotus.html          ├── lychee.html
    ├── mango.html          ├── marigold.html       ├── morning-glory.html
    ├── orange.html         ├── orchid.html         ├── pansy.html
    ├── papaya.html         ├── passion-flower.html ├── periwinkle.html
    ├── petunia.html        ├── pineapple.html      ├── pomegranate.html
    ├── poppy.html          ├── rose.html           ├── snapdragon.html
    ├── sunflower.html      ├── tulip.html          ├── water-lily.html
    ├── watermelon.html     └── zinnia.html
```

---

## 🚀 Getting Started / Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` — *or* any static file server / modern web browser.

### 1. Clone the repository
```bash
git clone https://github.com/rayaantasnim/plantipedia-clone.git
cd plantipedia-clone
```

### 2. Run with Node.js / Express (Recommended)
```bash
npm install
npm run dev
```
Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

> **Note:** Using the Express server (`server.js`) automatically handles `/Plants/*` to `/plants/*` URL casing on case-sensitive systems like Linux and macOS (case-sensitive APFS).

### 3. Alternative: Open as a Static Site
You can also open `index.html` directly in your browser or serve the root folder with an extension such as VS Code **Live Server**.

---

## 🙏 Credits & Acknowledgments

- Forked from **[`shahjahankabir22459-ship-it/plantipedia-upgrade`](https://github.com/shahjahankabir22459-ship-it/plantipedia-upgrade)**.
- External plant photography linked from Pexels, Unsplash, iStock, Shutterstock, and Dreamstime remains the property of its respective owners.