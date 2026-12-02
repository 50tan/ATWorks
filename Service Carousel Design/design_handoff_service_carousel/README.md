# Handoff: Service Carousel (clothesline) + Tech strip

## Overview
A new "Services" section for atworks.co.in. The six services from `data.js` hang as retro window cards on a sagging dotted rope. Cards drift slowly, can be swiped left↔right, and swing on their clips. Below it, one row of web-technology capsules stays still until the user drags or scrolls it sideways, with fades at both edges.

## About the design files
`Service Carousel.dc.html` is a **design reference built in HTML** (open it in a browser next to `support.js`). Do not ship it as-is. Rebuild it in the ATWorks site's existing setup: plain HTML/CSS/JS in `index.html`, content read from `window.ATWORKS.services`, icons from the Lucide UMD script that is already loaded, and the existing `.win`, `.win-bar`, `.svc .ico`, `.chip` styles and `:root` variables.

## Fidelity
High fidelity. Colors, fonts, sizes and motion values below are final.

## Layout
- Section: `background: var(--merino)`, padding `80px 0 72px`, `overflow: hidden`.
- Header (`.wrap`, max 1180px): left = eyebrow "What we do" (Yellowtail 2rem, venice), h2 "Swipe through our services" (Bebas Neue, clamp(2.6rem,5vw,4rem), venice, line-height 1), intro "Drag the line either way. Everything is designed, built and launched by Tanishq and Anirudh." (1.1rem, max 52ch). Right = direction label (monospace .85rem venice, "RIGHT ← LEFT" / "LEFT → RIGHT") + two 52×52 square buttons:
  - Left: merino bg, venice icon, 2.5px venice border, shadow `4px 4px 0 var(--venice)`. Lucide `arrow-left`.
  - Right: venice bg, merino icon, shadow `4px 4px 0 var(--rock)`. Lucide `arrow-right`.
  - Hover `translate(-2px,-2px)` + shadow 6px; active `translate(2px,2px)` + shadow 1px.
- Stage: full width, height 470px, margin-top 36px, `cursor: grab`, `touch-action: pan-y`, `user-select: none`, focusable (tabindex 0).
- Rope: SVG path `M0 40 Q W/2 (40+2*sag) W 40`, stroke venice 3px, `stroke-dasharray: 1 7`, round caps. Default sag 70px.

## Service card (250px wide)
- Clip: 28×38 venice block with 2.5px ink border, centred on top (left 111px, top −14px), inner 10×16 rock rect with 2px ink border.
- Window (margin-top 14px): merino bg, 3px venice border, `box-shadow: 6px 6px 0 var(--venice)`.
- Title bar: paper bg, 3px venice bottom border, padding 8px 12px, 13px dots red #e5484d / amber #f5b83d / green #3dbb5c, title Bebas 1.2rem letter-spacing .12em venice: LANDING.EXE, BUSINESS.EXE, FOLIO.EXE, WEBAPP.EXE, FIX.EXE, LAUNCH.EXE.
- Body: padding 20px, fixed height 236px, column gap 10px. Icon tile 56×56 (rock bg, 2.5px venice border, 30px Lucide icon, stroke-width 2.25). Title Bebas 1.8rem ink. Text .98rem/1.5.
- Content = `ATWORKS.services` (icon, title, text).

## Carousel motion (requestAnimationFrame loop, write transforms directly to the DOM)
- Render the 6 services twice (12 cards). Spacing S = 290px, loop length L = 12·S. Card x = `mod(i*S + offset, L) − S`.
- Rope height at card centre: t = (x+125)/W clamped to [−0.3, 1.3]; y = 40 + 4·sag·t(1−t). Rope slope angle = atan(4·sag(1−2t)/W).
- Transform: `translate(x, y−22) rotate(angle)`, transform-origin `125px 0`.
- Angle = 0.6·slopeAngle + swing (clamped ±28°) + idle sway `sin(time·1.3 + i·1.7)·1.2°`.
- Swing per card = damped spring: k = 60 + (i%3)·8, damping 3.2, driven by `−accel·0.012 − vel·0.002` (accel clamped ±4000 px/s²).
- Drift: velocity eases toward `dir · autoSpeed` (45 px/s) with factor `1 − e^(−1.8·dt)`. When a card is hovered, it eases to 0.
- Drag: pointer capture. offset += dx, velocity = 0.6·old + 0.4·instant. On release: if the pointer was still for more than 120ms, vel × 0.2. If |vel| > 60, dir = sign(vel) (the drift follows the last swipe).
- Arrow buttons / ArrowLeft / ArrowRight keys: set dir and add ±1100 px/s.
- Optional "ping-pong" mode: flip dir every 7s.

## Tech strip (one row)
- Capsules: Bebas 1.25rem, letter-spacing .08em, padding 6px 18px, 2.5px venice border, radius 999px, merino bg, ink text; hover venice bg / merino text. Gap 12px.
- Content (repeat the list so it loops seamlessly): HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Vercel, Firebase, MongoDB, PostgreSQL, Express, Supabase, Git, Figma. Edit to match the real stack.
- Edge fade: `mask-image: linear-gradient(90deg, transparent 0%, #000 22%, #000 78%, transparent 100%)` (+ `-webkit-` prefix).
- **Static by default.** It moves only through the user:
  - Drag: same pointer logic as the carousel, then inertia that decays with `vel *= e^(−3·dt)` and stops below 2 px/s.
  - Wheel: horizontal deltaX (or Shift + wheel) → `vel −= delta·6`. Register with `{passive:false}` and preventDefault only when there is horizontal input, so normal vertical page scroll is never blocked.
  - Wrap: translateX = `mod(off, half) − half`, where half = scrollWidth/2.
- Margin-top 28px under the stage.

## Tokens
merino #F5EEDD · paper #fff8ea · rock #84B3CE · venice #16587B · ink #0f3d56. Fonts: Bebas Neue, Yellowtail, Barlow (400/500/600), already loaded in index.html.

## Accessibility
- Stage label: "Services carousel. Drag or use arrow keys."
- Buttons labelled "Swipe right to left" / "Swipe left to right".
- Consider pausing the drift under `prefers-reduced-motion`.

## Files
- `Service Carousel.dc.html`: the design reference (needs `support.js` beside it).
