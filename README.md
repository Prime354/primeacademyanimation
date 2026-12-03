# Prime Academy — 3D Animation Landing Website

Production-quality single-page landing website for **Prime Academy** ("Digital Art With Excellence" — Since 2013), located at **601, Gala Empire, Opp. Doordarshan Metro Station, Drive-In Road, Thaltej, Ahmedabad, Gujarat 380054**.

## Tech Stack

- **React 18** + **Vite**
- **Framer Motion** (scroll reveals, parallax orbs, counters, hover tilt, reduced-motion support)
- **React Icons**
- **Plain CSS** with custom properties, glassmorphism (`backdrop-filter` + `-webkit-backdrop-filter` + fallback), and responsive mobile-first design

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Where to Customize

| What to Change | File |
| --- | --- |
| Business details, phone numbers, Gala Empire address, courses & durations, student projects, stats | `src/data/content.js` |
| Official Brand Logo (keep on dark glass surface) | `src/assets/prime-logo.png` |
| Colors, glassmorphism tokens, fonts, breakpoints | `src/styles/global.css` |
| Enquiry form submission (Google Sheets / EmailJS / API integration) | `src/components/Hero.jsx` & `src/components/Contact.jsx` (look for `TODO`) |
| Google Maps embed iframe for Gala Empire, Thaltej | `src/components/Contact.jsx` & `src/data/content.js` |
