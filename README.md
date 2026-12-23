# Brightframe website

React + Vite site with Lenis smooth scrolling, GSAP ScrollTrigger animations and React Bits components.

## Run it

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the production build
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, cPanel hosting).

## Edit content

All copy, prices, portfolio items and contact details are in `src/data.js`.
Replace every `[PLACEHOLDER]`, the Instagram handle and `whatsappUrl` (use `https://wa.me/62XXXXXXXXXX`).

## Where things live

- `src/lib/smoothScroll.js`: Lenis setup, synced to GSAP's ticker and ScrollTrigger
- `src/App.jsx`: sections and all GSAP scroll animations (one `useGSAP` + `gsap.matchMedia`)
- `src/components/reactbits/`: React Bits components (SplitText, Aurora, ShinyText, SpotlightCard, Magnet, TiltedCard, ScrollVelocity), MIT + Commons Clause, © David Haz
- `public/work/`: portfolio screenshots (swap in real screenshots after adding photos)
- `public/concepts/`: the full concept example pages linked from the portfolio

Animations respect `prefers-reduced-motion`; the portfolio pins and scrolls sideways only on screens 1024px and wider.
