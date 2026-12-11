# Arslan Ali Mansoori Portfolio

A futuristic portfolio for Arslan Ali Mansoori, built with React and Next/Vinext. It uses a black, gold and holographic-blue design. A short intro sequence assembles a particle brain, and hand-drawn canvas visuals appear throughout: a brain, a globe, a crystal core and a starfield. It also has scroll-reveal animations and needs no animation or 3D libraries.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by the dev server.

## Build and test

```bash
npm run build
npm test   # builds, then checks the server-rendered HTML
```

## Structure

- `app/page.tsx` renders the portfolio experience.
- `app/layout.tsx` sets metadata, fonts (Chakra Petch, Inter) and an inline boot script. The script turns on motion, and the intro on first visit, before the page paints.
- `app/globals.css` holds the design tokens (black, gold, holographic blue) and all styles.
- `components/PortfolioExperience.tsx` lays out the sections and runs navigation, the section indicator, scroll reveals, count-ups, the skills and services hubs, the projects globe and the timeline.
- `components/portfolio/data.ts` holds all content: profile, experience, education, skills, services, projects and case studies, achievements, certifications and contact details.
- `components/portfolio/holo.tsx` is the canvas engine and scenes: `HoloBrain`, `HoloGlobe`, `HoloCore`, `Starfield` and the SVG `HoloPlatform`.
- `components/portfolio/Intro.tsx` is the opening sequence. It plays once per browser session and can be skipped with the button, Esc, Enter or Space.
- `components/portfolio/icons.tsx` maps technology names to icons and lists the tech stack.
- `components/portfolio/ProjectArt.tsx` draws each project's generated artwork.
- `components/portfolio/CaseStudyModal.tsx` is the accessible case-study dialog.
- `components/portfolio/ui.tsx` has the typewriter and the section heading.
- `public/arslan-ali-mansoori-resume.pdf` is the resume download.
- `public/og.png` is the social preview image.

## Portrait

The photo is `public/arslan-ali-mansoori.jpg`, set by `photo` on `profile` in `components/portfolio/data.ts`. To change it, replace that file. Set `photo` to `null` to go back to the gold holographic brain in the hero and the "AM" monogram in About.

## Notes

To change content, edit `components/portfolio/data.ts`. It mirrors the resume PDF, so update both together.

All motion respects `prefers-reduced-motion`. With it turned on:

- the intro is skipped
- the canvases draw a single still frame
- scroll reveals, the typewriter, the orbits and the marquee stop
