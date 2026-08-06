# Arslan Ali Mansoori Portfolio

A cinematic 3D portfolio for Arslan Ali Mansoori, built with React, Next/Vinext, Tailwind CSS, React Three Fiber, GSAP, Framer Motion, Lenis, and post-processing effects.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by the dev server.

## Build

```bash
npm run build
```

## Structure

- `app/page.tsx` renders the portfolio experience.
- `components/PortfolioExperience.tsx` owns the content, scroll animation, custom cursor, intro, and sections.
- `components/scenes/` contains the code-native Three.js scenes.
- `public/arslan-ali-mansoori-resume.pdf` powers the resume download.
- `public/og.png` is the social preview image.

## Notes

The 3D scenes are abstract by design. To swap the hero core for a GLTF model later, replace the meshes inside `components/scenes/HeroCoreScene.tsx` with a `useGLTF` model from `@react-three/drei`, then keep the surrounding lights, post-processing, and reduced-motion fallback.
