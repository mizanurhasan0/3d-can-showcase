<div align="center">

# NITRO 3D Can Showcase

A scroll-driven landing page for an energy drink, built from a Figma design.

**[Live demo](https://3d-can-showcase.vercel.app/)**

![Next.js 16](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88ce02?logo=greensock&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)

<img src="docs/media/story.gif" alt="Scrolling from the Hero to About and Shop: the can flies between screens, then the shelf slides to other flavours" width="720" />

</div>

## Features

- **Flying can.** One 3D can travels from Hero to About to Shop as you scroll, spinning its label on the way.
- **Shop carousel.** Click, swipe or use the ←/→ keys. Every can slides and resizes; the ends wrap around.
- **Cart.** Slide-in drawer, quantities, saved across tabs.
- **Checkout.** Its own page: validated delivery form, editable order summary, cash on delivery (demo) and an order confirmation.
- **Pixel-matched.** 1 Tailwind unit = 1 Figma pixel, scaled to any screen.
- **Accessible.** Native `<dialog>`s, keyboard support, live regions, reduced motion.

## Desktop

| Hero                         | About                              | Shop                                 |
| ---------------------------- | ---------------------------------- | ------------------------------------ |
| ![Hero](docs/media/hero.jpg) | ![About](docs/media/about.jpg)     | ![Shop](docs/media/shop.jpg)         |
| **Cart**                     | **Gallery**                        | **Lightbox**                         |
| ![Cart](docs/media/cart.jpg) | ![Gallery](docs/media/gallery.jpg) | ![Lightbox](docs/media/lightbox.jpg) |

<p align="center"><img src="docs/media/contact.jpg" alt="Contact" width="66%" /></p>

## Checkout

| Delivery details and summary         | Order confirmed                |
| ------------------------------------ | ------------------------------ |
| ![Checkout](docs/media/checkout.jpg) | ![Order](docs/media/order.jpg) |

## Mobile

![Mobile: Hero, About, Shop, Gallery and Contact](docs/media/mobile.jpg)

<p align="center"><img src="docs/media/checkout-mobile.jpg" alt="Mobile checkout: summary, form and confirmation" width="75%" /></p>

## Performance

Home page, Google Chrome, median of 3 loads (`pnpm perf`), measured on 4 December 2026.

| Profile                           | Where     | FCP    | LCP    | TBT  | CLS | JS     |
| --------------------------------- | --------- | ------ | ------ | ---- | --- | ------ |
| Desktop (1440 × 900)              | Live site | 0.40 s | 0.64 s | 0 ms | 0   | 210 KB |
| Mobile (Pixel 7, slow 4G, 4× CPU) | Live site | 0.84 s | 2.77 s | 3 ms | 0   | 210 KB |
| Desktop (1440 × 900)              | localhost | 0.04 s | 0.04 s | 0 ms | 0   | 203 KB |
| Mobile (Pixel 7, slow 4G, 4× CPU) | localhost | 0.69 s | 1.51 s | 2 ms | 0   | 203 KB |

TBT and CLS are within Google's "good" range everywhere. On the live site,
throttled mobile LCP is slightly above the 2.5 s target.
The can is placed by CSS before JavaScript arrives, so the largest image
paints without waiting for GSAP.

## Getting started

```bash
pnpm install
pnpm dev
```

| Script                        | What it does                                      |
| ----------------------------- | ------------------------------------------------- |
| `pnpm build` / `pnpm start`   | Production build / serve it                       |
| `pnpm lint` / `pnpm format`   | ESLint / Prettier                                 |
| `pnpm test` / `pnpm test:e2e` | Unit tests (Vitest) / browser tests (Playwright)  |
| `pnpm perf [url]`             | Measure Web Vitals (default `localhost:3100`)     |
| `pnpm media [url]`            | Re-capture the screenshots and GIF (needs ffmpeg) |

Browser scripts use your installed Google Chrome. For deployment, set
`NEXT_PUBLIC_SITE_URL` so Open Graph, `robots.txt` and `sitemap.xml` use the real domain.

<details>
<summary><b>How it works</b></summary>

- **Design units:** `--spacing = min(page width / 1920, 100svh / 900)` (390 × 760 on mobile), so `left-88` means 88 Figma px on any screen.
- **Flying can:** each screen marks the can's place with an invisible `<CanSlot>`. `CanStory` measures them and blends between them on every scroll frame with the Figma easing.
- **Carousel:** FLIP. Record where every can is, let React move them, animate from old to new with GSAP.
- **Content** lives in `data/`, so a new flavour or gallery image needs no component change.

</details>

## Notes

- Checkout and the contact form are demos (no backend).
- The display font _Sakana_ (Drizy Studio) is free for **personal use only**; commercial use needs a licence from its author.
- Code is MIT ([LICENSE](LICENSE)); the font and design assets are not covered.
