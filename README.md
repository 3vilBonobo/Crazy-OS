# BRAT.OS

A fictional computer with a disputed administrator. Open My Computer, try to take it back, then see what happens when you close the window.

- Find Paint, Calculator, Command Prompt and Notepad in Start. The desktop starts with five shortcuts.
- In My Documents, open Definitely_Not_About_You.txt. The diary uses predefined reactions to session events. It never copies your writing, drawings or command history. Restart clears it.
- One victory earns a certificate. After two, open it to enforce a minute of cooperation, or enter `terms` in Command Prompt. After disputing Calculator’s bill, look in My Documents to contest the summons.
- Draw a stroke to attract an audience. Try the eraser twice, draw a line or box, or pause and see who signs the drawing. Uninvited additions never become part of the PNG.
- Try ordinary sums. You can reclaim a detained answer or wait for its release. Dispute the calculator’s fictional invoice and check the Recycle Bin.
- In Command Prompt, type `help` to see the dares. Try “who's in charge” and audit the votes, or follow “behave” through its counteroffers. “silence” switches to gestures until “speak”. Escape dismisses an active performance before closing the window.
- Paint works with a pointer, touch or the keyboard. Focus the canvas, move with arrows and press Space to start or finish. Keep merges the portrait into the painting. Reject removes the preview. Save PNG exports the committed canvas. Undo remembers up to 18 edits.
- Calculator supports immediate desk arithmetic, percentages, repeated equals and keyboard input. Enter calculates and C clears.
- Command Prompt accepts fictional commands only. Try `help`, `admin`, `tasks` and `terms`. Win two different disputes to negotiate one minute of cooperation. Arrow keys recall past commands.
- Programs keep their data when closed. Restart or reloading the page clears the session.
- In Notepad, type a recognised phrase on the last line or choose one from the list. Select Hand to BRAT.OS or press Ctrl+Enter. Drafts remain in memory until restart. Try “I am the boss” before claiming authority in Control Panel.
- Rename FINAL in My Documents to challenge the suffix. Choose a wallpaper in Control Panel. Move a window three times to see it buckle up.
- Occasional remarks slide up above the clock. Good Behaviour silences spontaneous remarks, and reduced motion skips the slide.
- Start → Task Manager lets you end Attitude.exe for 12 seconds. Good Behaviour lasts until switched off or the session restarts.
- Control Panel settles ownership. Maximise a window to meet David while EgoService.exe is running.
- My Documents lists fictional system files. Choose Desktop to put one on the desktop, then drag it to the bin or use Move to bin. The first mischievous empty operation spills files. Reopen Recycle Bin to restore or delete them.
- Escape dismisses the active encounter or closes the front window. Start → Shut Down ends the fictional session. Restart resets it.

Run `npm run dev` for local play. Use `node --test *.test.mjs` with Node 22.18+ and `npm run build -- --outDir dist/brat-os` to check without updating the published files. The session controller lives in `personality.ts` and desktop reactions in `desktop.ts`.

## Archived experiences

Use `?preview=classic` for the previous comic desktop, `?preview=exhibition` for the art desktop below, or `?preview=legacy` for the original dialogs.

## Desktop interventions

These instructions apply to the exhibition preview.

- Start → Play Movie runs a 35-second silent demonstration in a separate desktop. Follow Gerald, a witness behind the blinds and a missing banana slice into the final exhibition. Stop Movie or Escape returns to your own desktop. The same sequence plays with shorter transitions when reduced motion is enabled.
- Start → Shut Down opens an optional exhibition at any time. The most recent subject takes the plinth. Earlier subjects, drive tools, inspections and Gerald's escape change the print. Return to Desktop or Escape keeps the session. Restart clears it. History stays in memory and excludes document text.

- Open My Computer → Drive (B:) for the fictional hardware utilities. Choose Benchmark to run the inspection. Hover over the fruit or adjust the lens slider. In Defragment, send the spare slice to the bin. In Capacity, press the oversized banana. Empty the bin to exhibit Sector No. 5. Local Disk (C:) still opens My Documents.

- Close a window that leaves open space. The Ministry occasionally measures the vacancy. Appeal to reopen the same window, including any edits in Read Me. Opening another app clears the inspection.
- Minimize a window and restore it from its taskbar button to watch it fold down and spring back.
- Drag one window across another or move its focused title bar with arrow keys. The shared area opens a spy's blinds. Release to catch the pigeon.
- Click or tap the empty desktop. Dodge the hand or let it catch you. Focus the desktop and press Enter for a keyboard alternative.
- Give a lone window a long sideways pull, or press Shift and a sideways arrow on its title bar. Short adjustments stay quiet. The boat carries the window icon to the tray. Send it to the Recycle Bin to make room for the next wave.
- Open My Documents → Aquarium and Garden. Gerald and Daisy stay on the desktop. Drag them together or activate either portrait to swap costumes. Arrow keys move a focused portrait. Reopen its folder to locate it.
- Try dragging Gerald onto the Recycle Bin twice. Bin or Delete works immediately. Restore either resident from the bin or empty it to exhibit your collection, newest first. Next visits each piece. Touch an artwork to become its co-author.

Drive utilities and multi-item shows stay open until dismissed. Use Escape, the × in the upper right, or a taskbar window to return to the desktop. The latest discard peeks out of the bin. Touching a gallery piece leaves an illustrated ink mark that reappears in the shutdown print, even after you browse other works. Start → Restart clears the desktop.

Append `?preview=review` to replay the seven pieces directly. Repeated presses of Gallery cycle through all five exhibits. Each button starts with a clean desktop and keeps the final frame available until dismissed. Use `?preview=legacy` for the previous 32 dialogs via Start → Task Manager and the original movie via Start → Play Movie.

## Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npx tsc --noEmit` and `npx vite build --outDir dist` for a check without changing the Pages directory. The regular `npm run build` refreshes docs. Use `npx vite preview --outDir dist` to inspect the result locally.

## How it works

- `main.ts` manages application windows, interaction progress, Web Audio cues and the movie clock.
- `drive.ts` and `drive.css` contain the three Banana Drive performances.
- `gallery.ts` and `gallery.css` define the miniature collection and its responsive exhibition layout.
- `interventions.ts` and `interventions.css` implement the prototype triggers, motion and layout.
- `encounters.ts` controls legacy pacing and draws without replacement. Run `node --test encounters.test.mjs` on Node 22.18+ to check discovery and repetition.
- `mischief.ts` and `mischief.css` compose the 32 interactive prints from 24 local cutouts, graphics and live type.
- `scenes.ts` builds the collage from positioned layers and GSAP timelines. Seeded variation controls placement, scale and rotation.
- `style.css` provides the desktop, masks, patterns and responsive poster layout.
- `icons.ts` draws the SVG desktop icons. See [asset credits](ATTRIBUTION.md).

## GitHub Pages

Pages serves the `docs/` directory on `master`. Rebuild and include the updated directory with source changes before publishing. Vite uses relative URLs so the site runs under the repository path.
