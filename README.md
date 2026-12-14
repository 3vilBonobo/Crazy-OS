# CTRL+ART+DEL

**Creative Technology Experiment 002** · [Launch Crazy OS](https://3vilbonobo.github.io/Crazy-OS/)

A desktop has developed taste. A system error grows a marble head, a folder looks back at you, and a goldfish escapes through a stack of windows.

## Explore

Choose **Explore Desktop**, then open the local disk. Open folders, drag title bars, close applications or empty the simulated Recycle Bin. When each composition clears, another action advances the sequence. Try moving your pointer while the eyes are open.

**Play Movie** runs the six scenes in 35 seconds with a fixed seed. Keep the tab visible for recording. The last scene reboots the fictional desktop and offers a replay.

The speaker toggles synthesized sound. Escape resets the experience, including temporary edits to Read Me.txt. The desktop has no access to your computer's files. Reduced motion preferences replace animated reveals with still compositions.

## Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` for strict TypeScript checks and a production build. Use `npx vite preview` to inspect the result locally.

## How it works

- `main.ts` manages application windows, interaction progress, Web Audio cues and the movie clock.
- `scenes.ts` builds the collage from positioned layers and GSAP timelines. Seeded variation controls placement, scale and rotation.
- `style.css` provides the desktop, masks, patterns and responsive poster layout.
- `icons.ts` draws the SVG desktop icons. See [asset credits](ATTRIBUTION.md).

## GitHub Pages

Pages serves the `docs/` directory on `master`. Rebuild and include the updated directory with source changes before publishing. Vite uses relative URLs so the site runs under the repository path.
