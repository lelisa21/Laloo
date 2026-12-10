# Lelisa Hailu — Portfolio

A React + Vite portfolio built around the real projects, screenshots, experience and engineering decisions in this repository.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build` and preview it with `npm run preview`.

## Homepage experience: Portfolio Floor

The homepage opens with a playable third-person walkthrough built with Three.js. A full-body stylised guide character walks through six destinations that map directly to real portfolio content:

1. Selected work — the actual project case studies and screenshots.
2. Engineering stack — the real frontend, backend, database and design tools.
3. Experience — roles, teams and delivery history.
4. Proof & recognition — certificates, community work and awards.
5. The person behind it — the existing About page.
6. Start a conversation — the real contact section.

### Controls

- Move with `W`, `A`, `S`, `D` or the arrow keys.
- Walk close to a destination and press `E` to open it.
- Or select a checkpoint in the recruiter route panel; the character walks there automatically.
- On touch screens, use the on-screen directional controls and the destination panel.

The scene uses actual project screenshots and portfolio assets as the destination displays. It does not create fictional projects or claim that a simulated interaction is a production feature. The rest of the homepage remains accessible through normal scrolling and navigation.

## Main stack

- React 19
- Vite
- Three.js
- Framer Motion
