# Map scripts for Appendix 12

Ported from the Chinese edition's `工具/地图/` with English labels. One command regenerates every map:

    bash tools/maps/make.sh

- `images/Appendix12-*.svg`: the eight figures used by Appendix 12 and the site (styles embedded, can be opened on their own).
- `maps/`: the same SVGs, PNGs at twice the size, and the interactive `Luminous_Atlas.html` (on the site as `atlas.html`).
- `tools/maps/out/Appendix12-draft.md`: a draft of the appendix text from the current data; it does not overwrite `text/101-Appendix12-Maps.md`.

The chapter lists in the gazetteer are found by searching the **Chinese** text (chapter numbers are the same in both editions), so the `jing` repository must sit beside this one, or set `JING=/path/to/jing`.

| File | Contents |
| --- | --- |
| `places.js` | Place names, coordinates, modern locations, parts of the book, Chinese search terms |
| `maps.js` | Extent of each map, which places it shows, routes, numbered circles, labels for mountains and rivers |
| `city.js` | Figure 7, Chang'an (ward names, gates, numbers) |
| `events.js` | Captions, introductions, numbered events, gazetteer groups and notes (shared by the atlas and the draft) |
| `render.js` | Projection, base map, label placement |
| `mapcss.css` | Map colours and fonts |
| `build_page.js` | The interactive atlas page |
| `gen_md.js` | Draft of the appendix text |
| `png.js` | PNG rendering with Playwright |

Base map data come from Natural Earth (public domain) and are downloaded into `ne/` on first run; they are not committed.
