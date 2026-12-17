// Builds the interactive atlas (maps/Luminous_Atlas.html) from the SVGs in out/ and the text in events.js.
const fs = require("fs");
const P = require("./places.js");
const E = require("./events.js");
const chap = Object.assign(JSON.parse(fs.readFileSync(__dirname + "/chap.json")), E.chapFix);
const svg = id => fs.readFileSync(`${__dirname}/out/${id}.svg`, "utf8");
const css = fs.readFileSync(__dirname + "/mapcss.css", "utf8");
const esc = t => String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const md = t => esc(t).replace(/\*([^*]+)\*/g, "<em>$1</em>");
const COL = {p1:"#b3261e",p2:"#1f4f9c",p3:"#a86b00",1:"#b3261e",2:"#1f4f9c",3:"#a86b00"};
const F = Object.fromEntries(E.map(f => [f.id, f]));

const sw = (c, dash, w=3) => `<svg class="sw" viewBox="0 0 34 10" aria-hidden="true"><path d="M2 5H32" stroke="${COL[c]||c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:""} stroke-linecap="round" fill="none"/></svg>`;
const keyRow = items => `<ul class="key">${items.map(([c,d,t,w])=>`<li>${sw(c,d,w)}<span>${esc(t.replace(/^[A-Z][a-z]+ (solid|dashed|dotted) line: /,""))}</span></li>`).join("")}</ul>`;
const evList = evs => `<ol class="ev">${evs.map(([n,when,what,ch])=>`<li><b class="bn">${n}</b><div><span class="when">${esc(when)}</span>${esc(what)}${ch?`<span class="ch">${esc(/^(from|told)/.test(ch)?ch:ch)}</span>`:""}</div></li>`).join("")}</ol>`;
const mapBox = (id, minw, label) => `<div class="mapctl" role="group" aria-label="Zoom ${esc(label)}"><button type="button" data-z="in" data-t="${id}" aria-label="Zoom in">＋</button><button type="button" data-z="out" data-t="${id}" aria-label="Zoom out">－</button><button type="button" data-z="reset" data-t="${id}">Reset</button></div><div class="mw" id="w-${id}" style="--minw:${minw}px">${svg(id)}</div>`;
const head = (f, extra="") => `<div class="head2"><h2>${esc(f.head)}</h2><p>${md(f.intro)}${extra}</p></div>`;

const sections = [];
sections.push(`<section class="band" id="whole">
${head(F.m1)}
${mapBox("m1",980,"the whole book")}
<div class="cols3">${keyRow(F.m1.key)}</div></section>`);

sections.push(`<section class="band alt" id="battlefields">
${head(F.m2)}
${mapBox("m2",900,"Book One battlefields")}
<div class="split">${evList(F.m2.ev)}${keyRow(F.m2.key)}</div></section>`);

sections.push(`<section class="band" id="road">
${head(F.m3)}
${mapBox("m3",980,"the road to the Patriarchate")}
<div class="split">${evList(F.m3.ev)}
<div class="inset"><h3>${esc(F.m3b.head)}</h3><p>${esc(F.m3b.intro)} In the ninth month of 823 Guangzheng took ship at Guangzhou for the Patriarchate to ask for a bishop; in 832 he died at Basra waiting for a ship.</p>
${mapBox("m3b",640,"the sea route")}
${evList(F.m3b.ev)}</div>
</div></section>`);

sections.push(`<section class="band alt" id="exodus1">
${head(F.m4a)}
${mapBox("m4a",960,"the Huichang exodus I")}
<div class="split">${evList(F.m4a.ev)}${keyRow(F.m4a.key)}</div></section>`);

sections.push(`<section class="band" id="exodus2">
${head(F.m4b)}
${mapBox("m4b",980,"the Huichang exodus II")}
<div class="split">${evList(F.m4b.ev)}${keyRow(F.m4b.key)}</div></section>`);

sections.push(`<section class="band alt" id="changan">
${head(F.m6)}
<div class="citygrid">
<div>${mapBox("m6",760,"Chang'an")}</div>
<div>${evList(F.m6.ev)}</div></div>
<div class="inset wide"><h3>${esc(F.m5.head)}</h3>
<div class="jj">${mapBox("m5",560,"the capital region")}
${evList(F.m5.ev)}</div></div>
</section>`);

let rows = "";
for(const [g, ids] of E.groups){
  rows += `<tr class="grp"><th colspan="4">${esc(g)}</th></tr>`;
  for(const id of ids){ const p = P[id];
    rows += `<tr><td class="nm">${esc(p.n.replace(" (approx.)",""))}</td><td>${esc(E.modOverride[id]||p.mod)}</td><td class="pp">${p.p.map(k=>`<i style="background:${COL[k]}" title="Book ${["One","Two","Three"][k-1]}"></i>`).join("")}<span>${E.partsName(p.p)}</span></td><td class="cc">${E.fmtCh(chap[id])}</td></tr>`; }
}
sections.push(`<section class="band" id="gazetteer">
<div class="head2"><h2>Gazetteer: ${Object.keys(P).length} places, by region</h2>
<p>The "Books" column gives the parts of the novel in which the place appears. Chapter numbers come from a full-text search of the (Chinese) text and count only the name itself; of the other names, only "the Eastern Capital", "Dunhuang", "Gaochang", "Yecheng", "Kabhanda", "Rajagriha" and "Samarkand" are counted.</p></div>
<div class="scroll"><table class="gz stack"><thead><tr><th>Place</th><th>Today</th><th>Books</th><th>Chapters</th></tr></thead><tbody>${rows}</tbody></table></div>
<div class="notes"><h3>Notes</h3>
${E.notes.map(n=>`<p>${md(n)}</p>`).join("\n")}</div>
</section>`);

const nav = [["whole","The whole book"],["battlefields","Book One battlefields"],["road","The road to the Patriarchate"],["exodus1","Huichang exodus (I)"],["exodus2","Huichang exodus (II)"],["changan","Chang'an and the capital region"],["gazetteer","Gazetteer"]];

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Luminous: An Atlas</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,500;0,700;1,500&family=Source+Sans+3:wght@400;500;700&display=swap" rel="stylesheet">
<style>
/* VOICE everyday reference: a reader's atlas bound into the back of a historical novel
   IDEA a printed atlas plate, mineral pigments of Dunhuang murals: cinnabar, azurite, ochre
   PICTURE the whole-book map across the first screen, then one plate per route, each with its numbered key
   COLOUR paper white ground, ink, azurite band for the masthead; cinnabar / azurite / ochre for the three parts
   TYPE EB Garamond for titles and map lettering, Source Sans 3 for text
   LAYOUT masthead band, map full width, key in columns below; phone: map scrolls sideways, key stacks */
:root{color-scheme:light;--bg:#fbfaf6;--alt:#f3efe4;--ink:#1d1c1a;--mute:#5f5a52;--line:#d9d1c0;--band:#17345c;--p1:#b3261e;--p2:#1f4f9c;--p3:#a86b00}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:64px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Source Sans 3","Helvetica Neue",Arial,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:"EB Garamond",Georgia,serif;line-height:1.2;letter-spacing:-.01em;margin:0;text-wrap:balance}
.band{padding:clamp(28px,4vw,56px) max(4vw,16px)}
.band>*{max-width:1240px;margin-inline:auto}
.alt{background:var(--alt)}
.mast{background:var(--band);color:#fff;padding:clamp(28px,4vw,48px) max(4vw,16px) 0}
.mast>.in{max-width:1240px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px 40px;align-items:end}
.mast h1{font-size:clamp(34px,5vw,52px)}
.mast p{margin:10px 0 0;color:#d6e0ee;max-width:60ch}
.parts{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:14px;color:#e8eef6}
.parts span{display:flex;align-items:center;gap:7px;white-space:nowrap}
.parts i{width:12px;height:12px;border-radius:50%;border:2px solid #fff}
nav{position:sticky;top:0;z-index:5;background:var(--band);border-top:1px solid #ffffff26;margin-top:24px}
nav .in{max-width:1240px;margin:0 auto;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
nav a{flex:none;color:#fff;text-decoration:none;padding:12px 12px;font-size:15px;border-bottom:3px solid transparent}
nav a:hover,nav a:focus-visible{border-bottom-color:#e2a29d;outline:none}
.head2{display:grid;gap:8px;margin-bottom:18px}
.head2 h2{font-size:clamp(24px,3vw,32px)}
.head2 p{margin:0;color:var(--mute);max-width:72ch}
.head2 em{font-style:normal;font-weight:700;color:var(--ink)}
.mapctl{display:flex;gap:6px;justify-content:flex-end;margin-bottom:6px}
.mapctl button{font:500 15px/1 "Source Sans 3",Arial,sans-serif;min-width:44px;height:36px;padding:0 12px;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:6px;cursor:pointer}
.mapctl button:hover{background:#f1ece0}
.mapctl button:focus-visible{outline:2px solid var(--band);outline-offset:2px}
.mw{overflow:auto;border:1px solid var(--line);border-radius:6px;background:#cddbe4;--z:1;-webkit-overflow-scrolling:touch}
.mw svg{display:block;width:calc(var(--z)*100%);min-width:calc(var(--z)*var(--minw));height:auto}
.split{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:20px 40px;margin-top:22px;align-items:start}
.cols3{margin-top:18px}
.key{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:14.5px;color:var(--mute)}
.cols3 .key{grid-template-columns:repeat(auto-fit,minmax(16em,1fr));gap:10px 28px}
.key li{display:flex;gap:10px;align-items:center}
.sw{width:34px;height:10px;flex:none}
.ev{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(17em,1fr));gap:12px 26px}
.ev li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.55}
.bn{flex:none;width:24px;height:24px;border-radius:50%;border:1.5px solid var(--ink);display:grid;place-items:center;font:700 12px/1 "Source Sans 3",Arial,sans-serif;background:#fff;margin-top:1px}
.when{display:block;font-weight:700;font-family:"EB Garamond",Georgia,serif}
.ch{display:block;color:var(--mute);font-size:13.5px}
.inset{margin-top:8px;padding:18px;border:1px solid var(--line);border-radius:8px;background:#fff;display:grid;gap:12px}
.inset h3{font-size:20px}
.inset p{margin:0;color:var(--mute);font-size:15px}
.inset .ev{grid-template-columns:1fr}
.inset.wide{margin-top:28px}
.jj{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:20px;align-items:start}
.citygrid{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:24px;align-items:start}
.citygrid .ev{grid-template-columns:1fr;gap:10px}
.scroll{overflow-x:auto}
table.gz{width:100%;border-collapse:collapse;font-size:15px}
.gz th,.gz td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
.gz thead th{font-family:"EB Garamond",Georgia,serif;font-size:15px;border-bottom:2px solid var(--ink)}
.gz tr.grp th{background:var(--alt);font-family:"EB Garamond",Georgia,serif;font-size:16px;padding-top:12px}
.gz .nm{font-weight:700;white-space:nowrap}
.gz .pp{white-space:nowrap}
.gz .pp i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:3px;vertical-align:1px}
.gz .pp span{margin-left:4px;color:var(--mute);font-size:13.5px}
.gz .cc{color:var(--mute);font-size:14px}
.notes{margin-top:28px;display:grid;gap:10px;max-width:80ch;margin-inline:0}
.notes h3{font-size:20px}
.notes p{margin:0;color:var(--mute);font-size:15px}
footer{padding:24px max(4vw,16px);color:var(--mute);font-size:13.5px;border-top:1px solid var(--line)}
footer a{color:var(--band)}
footer div{max-width:1240px;margin:0 auto}
@media(max-width:900px){.split,.citygrid,.jj{grid-template-columns:1fr}.mast>.in{grid-template-columns:1fr}}
@media(max-width:600px){.gz{font-size:14px}.stack thead{display:none}.stack tr{display:grid;padding-block:8px;border-bottom:1px solid var(--line)}.stack tr.grp{border:0}.stack td{border:0;padding:2px 0}.gz .cc{font-size:13px}nav a{padding:12px 9px;font-size:14px}}
@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
${css}
</style></head><body>
<header class="mast"><div class="in"><div><h1><em>Luminous</em>: An Atlas</h1><p>${Object.keys(P).length} places in the novel and the main routes of its three books, arranged by chapter. The numbers under each map match the circles on it.</p></div>
<div class="parts"><span><i style="background:var(--p1)"></i>Book One 755–765</span><span><i style="background:var(--p2)"></i>Book Two 765–818</span><span><i style="background:var(--p3)"></i>Book Three 821–852</span></div></div>
<nav aria-label="Maps"><div class="in">${nav.map(([h,t])=>`<a href="#${h}">${t}</a>`).join("")}</div></nav></header>
<main>${sections.join("\n")}</main>
<footer><div>This page is the interactive version of <a href="https://ny83427.github.io/luminous/101.html">Appendix 12　Maps</a> in <em>Luminous</em>, the English edition of 《景》. <a href="https://ny83427.github.io/luminous/">Back to <em>Luminous</em> online</a> · <a href="https://ny83427.github.io/jing/atlas.html">中文版地图集</a>. Base map data: Natural Earth.</div></footer>
<script>
{
  const st = {};
  document.addEventListener("click", e => {
    const b = e.target.closest("button[data-z]"); if(!b) return;
    const w = document.getElementById("w-" + b.dataset.t); if(!w) return;
    let z = st[b.dataset.t] || 1;
    const fx = (w.scrollLeft + w.clientWidth/2) / w.scrollWidth, fy = (w.scrollTop + w.clientHeight/2) / w.scrollHeight;
    if(b.dataset.z === "in") z = Math.min(3, z*1.4); else if(b.dataset.z === "out") z = Math.max(1, z/1.4); else z = 1;
    st[b.dataset.t] = z; w.style.setProperty("--z", z);
    w.scrollLeft = fx*w.scrollWidth - w.clientWidth/2; w.scrollTop = fy*w.scrollHeight - w.clientHeight/2;
  });
}
</script>
</body></html>`;
fs.writeFileSync(process.argv[2] || (__dirname + "/out/Luminous_Atlas.html"), html);
console.log((html.length/1024).toFixed(0) + "KB");
