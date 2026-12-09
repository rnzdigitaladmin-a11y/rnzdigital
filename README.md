# RNZ Digital — Agency Website

**Ideas into digital impact.**

Official responsive agency website for **RNZ Digital**, a Rwanda-based digital agency providing graphic design, website design and development, digital branding, social media content services, and practical AI & automation solutions.

Built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript**—no frameworks, build tools, backend servers, or external JS libraries required.

---

## Project Structure

```text
rnz-digital/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   ├── logo-mark.png
│   │   ├── favicon.png
│   │   └── portfolio/
│   │       ├── restaurant-poster-1.jpg (gallery)
│   │       ├── restaurant-poster-2.jpg
│   │       ├── restaurant-poster-3.jpg
│   │       ├── fashion-poster.jpg (gallery)
│   │       ├── fashion-brand-poster-1.jpg
│   │       ├── fashion-brand-poster-2.jpg
│   │       ├── fashion-brand-poster-3.jpg
│   │       ├── barbershop-poster.jpg
│   │       ├── restaurant-menu.jpg
│   │       ├── event-flyer.jpg
│   │       ├── website-project-1.jpg (gallery)
│   │       ├── website-project-2.jpg
│   │       └── brand-identity.jpg
│   └── icons/
│
└── README.md
```

---

## Running the Website Locally

### Option 1: Open Directly
Double-click `index.html` to open it in your default web browser.

### Option 2: Local Development Server (Recommended)
Run a lightweight local server from inside the `rnz-digital/` directory:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Logo & Favicon Assets

The official RNZ Digital brand assets are active across the site:
- `assets/images/logo.png` — Full RNZ Digital emblem displayed in the About section and Open Graph metadata.
- `assets/images/logo-mark.png` — Transparent RNZ geometric monogram used in the sticky navigation bar and footer.
- `assets/images/favicon.png` — Browser tab icon.

To replace them later, overwrite these files with updated PNGs keeping the same filenames.

---

## Portfolio Images

7 portfolio slots display your uploaded designs:
- **Restaurant Promotional Poster** (gallery, 3 pictures): `restaurant-poster-1.jpg`, `restaurant-poster-2.jpg`, `restaurant-poster-3.jpg`
- **Fashion Brand Poster** (gallery, 4 pictures): `fashion-poster.jpg`, `fashion-brand-poster-1.jpg`, `fashion-brand-poster-2.jpg`, `fashion-brand-poster-3.jpg`
- `barbershop-poster.jpg` — Barbershop Promotional Design
- `restaurant-menu.jpg` — Restaurant Digital Menu
- `event-flyer.jpg` — Business Event Flyer
- **Website Design Project** (gallery, 2 pictures): `website-project-1.jpg`, `website-project-2.jpg`
- `brand-identity.jpg` — Brand Identity / Logo Design

Gallery slots contain several pictures visitors can swipe through (touch swipe, arrow buttons, or dots). Clicking any picture opens the lightbox preview, where gallery pictures can also be flipped with the arrows, keyboard arrow keys, or a swipe.

To add or change pictures in a gallery, edit the `.portfolio-slide` buttons inside its `.portfolio-track` in `index.html`, keeping the same number of `.gallery-dot` buttons as slides so the dots and counter stay correct.

To add a new single-image slot later, copy an existing `.portfolio-card` article in `#portfolio` and change its image, `data-category`, title, and lightbox data attributes. CSS (`:has(img)`) automatically displays your image and hides the placeholder box.

---

## Configuring Contact Details & WhatsApp

All contact configuration lives in one object at the top of `js/script.js`:

```js
const RNZ_CONFIG = {
  businessName: 'RNZ Digital',
  businessEmail: 'rnzdigitaladmin@gmail.com',
  whatsappNumber: '250799609886', // Digits only with country code
  whatsappDisplay: '+250 799 609 886',
};
```

- **Updating WhatsApp:** Change `whatsappNumber` and `whatsappDisplay`. All "Order Now" pricing buttons and WhatsApp links update automatically.
- **Disabling WhatsApp:** Set `whatsappNumber: ''`. All WhatsApp action buttons and blocks are hidden automatically so no broken links appear.
- **Updating Email:** Update `businessEmail` in `js/script.js` and the `mailto:` links in `index.html`.
