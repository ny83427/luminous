// Writes a draft of Appendix 12 (captions, events, gazetteer) from events.js and chap.json.
// It does not overwrite text/101; compare by hand when the data change.
const fs = require("fs");
const P = require("./places.js");
const E = require("./events.js");
const chap = Object.assign(JSON.parse(fs.readFileSync(__dirname + "/chap.json")), E.chapFix);
const ev = list => list.map(([n,w,t,c]) => `${n}. **${w}**　${t}${c?` (${c.replace(/^Chs?\. /, m => m)})`:""}`).join("\n");
const out = [];
for (const f of E) {
  out.push(`## ${f.fig}　${f.title}`, "", f.intro, "", `![${f.cap}](../images/${f.file}.svg)`, "");
  if (f.id === "m1") out.push(f.key.map(k => "- " + k[2]).join("\n"), "");
  if (f.ev) out.push(ev(f.ev), "");
}
out.push("## Gazetteer", "", "| Region | Place | Today | Books | Chapters |", "| --- | --- | --- | --- | --- |");
for (const [g, ids] of E.groups) for (const id of ids) {
  const p = P[id];
  out.push(`| ${g} | ${p.n.replace(" (approx.)","")} | ${E.modOverride[id] || p.mod} | ${E.partsName(p.p)} | ${E.fmtCh(chap[id])} |`);
}
out.push("", "## Notes", "", E.notes.map(n => "- " + n).join("\n"));
fs.mkdirSync(require("path").dirname(process.argv[2] || __dirname + "/out/x"), {recursive: true});
fs.writeFileSync(process.argv[2] || (__dirname + "/out/Appendix12-draft.md"), out.join("\n") + "\n");
console.log("draft written");
