# Source of the 3D appendices

Copied from the Chinese edition's `互动/` (2551e74..bf6c7df) with the interface and data translated into English. `README.zh.md` is the Chinese original.

`huichang/`: Appendix 13, *The Huichang Exodus: A 3D Route Map*. Static HTML/CSS/JavaScript with MapLibre kept in the repository; satellite imagery, elevation and glyphs still load from online services. Sources and limits are given in the appendix text and in the scene's notes; keep the providers' attributions.

`daqin/`: Appendix 14, *Inside the Daqin Monastery: A 3D Model*. Eleven places of daily life, including the pharmacy, the sickroom and the plaque "大秦寺" over the gate. Three.js, its helpers and licence are kept locally; no external models or textures; WebGL with an SVG fallback.

Running `python3 tools/site/build_site.py` copies every subfolder here that has an `index.html`, and the shared CSS and JS, into `docs/interactive/`. Edit the files here, not the generated copies.

A map or model appendix declares `<!-- interactive: folder-name -->` after its title. The site then uses a full-window template, with the appendix text in an "About" dialog; the shell provides contents, previous/next and full-screen buttons (`tools/site/interactive.css`, `interactive.js`). Scenes hide their own header when opened with `?embed=1`.

Chapter numbers in the scenes follow the current numbering (Chapter 51 *Demet* added; the old 51 onwards moved up by one).

Preview through a static HTTP server; ES-module scenes do not run from file://.
