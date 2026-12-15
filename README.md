# CTRL+ART+DEL

**Creative Technology Experiment 002** · [Launch Crazy OS](https://3vilbonobo.github.io/Crazy-OS/)

A desktop has developed taste. A system error grows a marble head, a folder looks back at you, and a goldfish escapes through a stack of windows.

## Four desktop interventions

Explore the [desktop](https://3vilbonobo.github.io/Crazy-OS/) or use the [review controls](https://3vilbonobo.github.io/Crazy-OS/?preview=review) to replay individual scenes.

- Open an application, then maximize it and close it. The Ministry measures the vacancy.
- After a few desktop actions, move across the empty desktop. Dodge the hand or let it catch you. Focus the desktop and press Enter for a keyboard alternative.
- Drag a title bar sideways after two ordinary actions. Keep pulling, then release. Arrow keys move a focused title bar. Click the boat in the tray to send it to the Recycle Bin.
- Empty the Recycle Bin to exhibit the most recently discarded item. The bin starts with Lunch.bmp. Open My Documents → Garden or Aquarium and discard a copy to change the show. Touch the artwork to become its co-author. The exhibition ends automatically, or dismiss it with Escape or ×.

The first two ordinary operations stay quiet. Each encounter clears automatically and has a short cooldown. Consecutive repeats need six actions. Use Escape or the × in the upper right to dismiss the art. Start → Restart clears the desktop.

Append `?preview=review` to replay the four pieces directly. Repeated presses of Gallery cycle through all four exhibits. Each button starts with a clean desktop and keeps the final frame available until dismissed. Use `?preview=legacy` for the previous 32 dialogs via Start → Task Manager. The old poster and film remain accessible through Start. They have not been redesigned in this milestone.

## Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npx tsc --noEmit` and `npx vite build --outDir dist` for a check without changing the Pages directory. The regular `npm run build` refreshes docs. Use `npx vite preview --outDir dist` to inspect the result locally.

## How it works

- `main.ts` manages application windows, interaction progress, Web Audio cues and the movie clock.
- `gallery.ts` and `gallery.css` define the miniature collection and its responsive exhibition layout.
- `interventions.ts` and `interventions.css` implement the prototype triggers, motion and layout.
- `encounters.ts` controls legacy pacing and draws without replacement. Run `node --test encounters.test.mjs` on Node 22.18+ to check discovery and repetition.
- `mischief.ts` and `mischief.css` compose the 32 interactive prints from 24 local cutouts, graphics and live type.
- `scenes.ts` builds the collage from positioned layers and GSAP timelines. Seeded variation controls placement, scale and rotation.
- `style.css` provides the desktop, masks, patterns and responsive poster layout.
- `icons.ts` draws the SVG desktop icons. See [asset credits](ATTRIBUTION.md).

## GitHub Pages

Pages serves the `docs/` directory on `master`. Rebuild and include the updated directory with source changes before publishing. Vite uses relative URLs so the site runs under the repository path.
