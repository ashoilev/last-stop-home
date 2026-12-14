# Last Stop, Home

Open `index.html` in Safari or Chrome. On macOS, run `open index.html` from this folder. All artwork and sound are local. Keep the folder together.

Click ground to walk. Hover over glints to see names. Click a person or object to approach. Enter advances text, Tab and Enter select a choice, and Escape leaves the panel. Use J for the notebook. Scroll inside the notebook to see earlier entries. New memories become available along the route. Use Phone to decide about the missed call. Sound starts off.

On the seven, explore from your seat. Look through the rainy left window to advance the journey in stages. Signal near the driver after the bridge.

Where browser storage is available, Continue restores your location and decisions at the start of the scene. Wake up starts fresh. Private windows and some file URL settings may discard progress.

## Source and art

- The game runs directly from HTML with classic scripts. No build step, internet, Blender or package manager is required.
- `story.js` defines scene interactions, conditional conversations, and journal flags. `memories.js` contains optional notebook stories. A spoken line uses speaker number, invented speech, then English separated by vertical bars. Recurring terms include veshna (morning), dravik (coat), keldren (home), shirka (ring), threlvi (seven), tulvi (water) and kelvich (key).
- `nav.js` uses hand-traced walkable polygons and shortest paths via visible corners. Painting coordinates use a 760 × 427 reference frame. Each hotspot specifies its centre, width, height, destination and script.
- `game.js` draws the rain, moves the player, tracks decisions and controls dialogue. `style.css` handles layout, sprite cropping and bus sway.
- `art/` holds the original AI-generated PNGs. The four settings are full-frame paintings with stationary people. The character is a transparent three-pose strip mirrored for direction. The nine portraits form a three-by-three sheet in speaking order. Replace these PNGs in place using matching proportions. No Blender passes or intermediate exports were used.
- `audio.js` generates filtered noise, motor harmonics, intermittent details and sparse chords with Web Audio. No voice recordings.
- Optional development test from this folder with Node 24 or similar, `node tests/playthrough.cjs`. It simulates controls against a minimal DOM, checks two story routes, and verifies all pairs of approach points. It does not assess play time or sound quality.
