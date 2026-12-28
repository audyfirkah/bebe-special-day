# A Little World Made for You
Run: `python3 -m http.server 8000`, then open http://localhost:8000
- Text: edit `js/config.js`.
- Photos (`assets/images/`, .jpg): special (p2), portrait (p4), memory-1..4 (p5), timeline-1..3 (p8), album-1..2 (p9), collage-1..5 (p10), booth-1..4 (p15), wish (p16), chapter (p17), last-memory (p21), final-1..2 (p22). Missing files show a labelled placeholder. Add more list items in config and add matching photos.
- Music: `assets/audio/song.mp3`.
- Deploy: upload the folder contents to a GitHub repo, then Settings > Pages > deploy from the main branch. A public site is visible to anyone with the link, so check what you include.
- Tailwind loads from its Play CDN (no install, needs internet, not intended for production). Most styling is in `css/style.css`.
