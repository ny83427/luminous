// Plan of Chang'an: wards laid out in the order of Xu Song's Tang liangjing chengfang kao, sizes from archaeological survey, schematic only.
// Ward names are kept in Chinese as keys and rendered through EN.
const EN = {"东市": "East Market", "丰乐": "Fengle", "丰安": "Feng'an", "丰邑": "Fengyi", "义宁": "Yining", "亲仁": "Qinren", "休祥": "Xiuxiang", "保宁": "Baoning", "修德": "Xiude", "修政": "Xiuzheng", "修真": "Xiuzhen", "修行": "Xiuxing", "光德": "Guangde", "光福": "Guangfu", "光行": "Guangxing", "兰陵": "Lanling", "兴化": "Xinghua", "兴宁": "Xingning", "兴道": "Xingdao", "务本": "Wuben", "升平": "Shengping", "升道": "Shengdao", "和平": "Heping", "善和": "Shanhe", "嘉会": "Jiahui", "大业": "Daye", "大宁": "Daning", "大安": "Da'an", "大通": "Datong", "太平": "Taiping", "安业": "Anye", "安义": "Anyi", "安乐": "Anle", "安仁": "Anren", "安兴": "Anxing", "安善": "Anshan", "安定": "Anding", "安德": "Ande", "安邑": "Anyi", "宣义": "Xuanyi", "宣平": "Xuanping", "宣阳": "Xuanyang", "居德": "Jude", "崇业": "Chongye", "崇义": "Chongyi", "崇仁": "Chongren", "崇化": "Chonghua", "崇德": "Chongde", "崇贤": "Chongxian", "布政": "Buzheng", "常乐": "Changle", "常安": "Chang'an", "平康": "Pingkang", "延寿": "Yanshou", "延康": "Yankang", "延祚": "Yanzuo", "延福": "Yanfu", "开化": "Kaihua", "开明": "Kaiming", "归义": "Guiyi", "待贤": "Daixian", "怀德": "Huaide", "怀贞": "Huaizhen", "怀远": "Huaiyuan", "敦义": "Dunyi", "敦化": "Dunhua", "新昌": "Xinchang", "昌乐": "Changle", "昌明": "Changming", "昭国": "Zhaoguo", "昭行": "Zhaoxing", "晋昌": "Jinchang", "普宁": "Puning", "曲池": "Quchi", "永乐": "Yongle", "永兴": "Yongxing", "永和": "Yonghe", "永嘉": "Yongjia", "永宁": "Yongning", "永安": "Yong'an", "永崇": "Yongchong", "永平": "Yongping", "永达": "Yongda", "永阳": "Yongyang", "立政": "Lizheng", "群贤": "Qunxian", "胜业": "Shengye", "西市": "West Market", "辅兴": "Fuxing", "通义": "Tongyi", "通化": "Tonghua", "通善": "Tongshan", "通济": "Tongji", "通轨": "Tonggui", "道德": "Daode", "道政": "Daozheng", "醴泉": "Liquan", "金城": "Jincheng", "长乐": "Changle", "长兴": "Changxing", "长寿": "Changshou", "青龙": "Qinglong", "靖善": "Jingshan", "靖安": "Jing'an", "靖恭": "Jinggong", "颁政": "Banzheng", "西明寺": "Ximing Temple", "荐福寺": "Jianfu Temple", "大兴善寺": "Daxingshan Temple", "大慈恩寺": "Da Ci'en Temple", "郭子仪宅": "Guo Ziyi's house", "大秦寺": "Daqin Monastery", "开远门": "Kaiyuan Gate", "金光门": "Jinguang Gate", "延平门": "Yanping Gate", "通化门": "Tonghua Gate", "春明门": "Chunming Gate", "延兴门": "Yanxing Gate", "明德门": "Mingde Gate", "安化门": "Anhua Gate", "启夏门": "Qixia Gate"};
const en = n => EN[n] || n;
const s = 0.11, ox = 120, oy = 250;
const X = m => ox + m*s, Y = m => oy + m*s;
const Wm = 9721, Hm = 8652;
const colX = [0,1150,2300,3450,4155,4860,5565,6270,7420,8570,9721];
const rowS = [0,834,1668,2502,3335]; for(let i=1;i<=9;i++) rowS.push(3335+i*590.8);
const W = Math.round(X(Wm)+120), H = Math.round(Y(Hm)+80);
const C = {p1:"#b3261e", p3:"#a86b00"};
const esc = t => String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");

const side = {
  0:["修真","普宁","义宁","居德","群贤","怀德","崇化","丰邑","待贤","永和","常安","和平","永阳"],
  1:["安定","休祥","金城","醴泉","西市","","怀远","长寿","嘉会","永平","通轨","归义","昭行"],
  2:["修德","辅兴","颁政","布政","延寿","光德","延康","崇贤","延福","永安","敦义","大通","大安"],
  7:["","","永兴","崇仁","平康","宣阳","亲仁","永宁","永崇","昭国","晋昌","通善","通济"],
  8:["长乐","大宁","安兴","胜业","东市","","安邑","宣平","升平","修行","修政","青龙","曲池"],
  9:["","兴宁","永嘉","","道政","常乐","靖恭","新昌","升道","立政","敦化","",""],
};
const mid = {
  3:["太平","通义","兴化","崇德","怀贞","宣义","丰安","昌明","安乐"],
  4:["善和","通化","丰乐","安业","崇业","永达","道德","光行","延祚"],
  5:["兴道","开化","安仁","光福","靖善","兰陵","开明","保宁","安义"],
  6:["务本","崇义","长兴","永乐","靖安","安善","大业","昌乐","安德"],
};
// wards that appear in the novel: shaded
const story = new Set(["义宁","醴泉","光德","布政","金城","延康","崇贤","亲仁","崇义","常乐","敦化"]);
const sub = {"延康":"西明寺","开化":"荐福寺","靖善":"大兴善寺","晋昌":"大慈恩寺","亲仁":"郭子仪宅","义宁":"大秦寺"};

const out = [];
out.push(`<rect class="cfield" width="${W}" height="${H}"/>`);
// Forbidden Park, Daming Palace
out.push(`<text class="cterr" x="${X(2300)}" y="${Y(-1150)}" text-anchor="middle" font-size="18" letter-spacing="3">FORBIDDEN PARK</text>`);
out.push(`<path class="cpalace" d="M${X(6270)} ${Y(0)}L${X(6270)} ${Y(-2150)}L${X(7300)} ${Y(-2150)}L${X(7750)} ${Y(-1500)}L${X(7750)} ${Y(0)}Z"/>`);
out.push(`<text class="cpl" x="${X(7000)}" y="${Y(-1000)}" text-anchor="middle" font-size="15">Daming Palace</text>`);
// city wall
out.push(`<rect class="cwall" x="${X(0)}" y="${Y(0)}" width="${Wm*s}" height="${Hm*s}"/>`);
const inset = 32;
const cell = (c, r0, r1, extra={}) => {
  const xl = colX[c] + inset + (c===5?45:0), xr = colX[c+1] - inset - (c===4?45:0);
  const yt = rowS[r0] + inset, yb = rowS[r1] - inset;
  return [X(xl), Y(yt), (xr-xl)*s, (yb-yt)*s];
};
const lab = [];
function ward(name, c, r0, r1){
  const [x,y,w,h] = cell(c,r0,r1);
  let cls = "cward";
  if(name==="西市"||name==="东市") cls = "cmarket";
  if(story.has(name)) cls = "cward st";
  if(name==="义宁") cls = "cward yn";
  out.push(`<rect class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`);
  if(!name) return;
  const cx = x+w/2, cy = y+h/2;
  const big = name==="西市"||name==="东市";
  const fs = big?15:(w<80?11:12.5);
  lab.push(`<text class="cw${story.has(name)?" st":""}${name==="义宁"?" yn":""}${big?" big":""}" x="${cx.toFixed(1)}" y="${(cy+(sub[name]?-2:4)).toFixed(1)}" font-size="${fs}" text-anchor="middle">${esc(en(name))}</text>`);
  if(sub[name]){ const t = en(sub[name]); const two = w < 80 && t.includes(" ");
    const lines = two ? [t.slice(0, t.lastIndexOf(" ")), t.slice(t.lastIndexOf(" ")+1)] : [t];
    lines.forEach((ln, k) => lab.push(`<text class="csub${name==="义宁"?" yn":""}" x="${cx.toFixed(1)}" y="${(cy+13+k*11).toFixed(1)}" font-size="${two?9.5:10.5}" text-anchor="middle">${esc(ln)}</text>`)); }
}
for(const [c, arr] of Object.entries(side)){
  arr.forEach((n,i)=>{
    if(n==="西市"||n==="东市") return ward(n,+c,i,i+2);
    if(n===""&&(arr[i-1]==="西市"||arr[i-1]==="东市")) return;
    if(+c===9 && (i===3||i===11||i===12)) return; // Xingqing Palace and Qujiang drawn separately
    if(+c===9 && i===2){ const [x,y,w,h]=cell(9,2,3); out.push(`<rect class="cward" x="${x}" y="${y}" width="${w}" height="${h/2-6}"/>`); lab.push(`<text class="cw" x="${x+w/2}" y="${y+h/4+2}" font-size="11" text-anchor="middle">Yongjia</text>`); return; }
    ward(n,+c,i,i+1);
  });
}
for(const [c, arr] of Object.entries(mid)) arr.forEach((n,i)=>ward(n,+c,i+4,i+5));
// Xingqing Palace
{ const x=X(colX[9]+inset), y=Y(rowS[2]+ (rowS[3]-rowS[2])/2), w=(colX[10]-colX[9]-2*inset)*s, h=Y(rowS[4]-inset)-y;
  out.push(`<rect class="cpalace" x="${x}" y="${y}" width="${w}" height="${h}"/>`);
  lab.push(`<text class="cpl" x="${x+w/2+6}" y="${y+h/2-2}" font-size="12" text-anchor="middle">Xingqing</text>`); lab.push(`<text class="cpl" x="${x+w/2+6}" y="${y+h/2+13}" font-size="12" text-anchor="middle">Palace</text>`); }
// Qujiang Pool
{ const x0=X(colX[9]+inset), y0=Y(rowS[11]+inset), w=(colX[10]-colX[9]-2*inset)*s, h=Y(rowS[13]-inset)-y0;
  out.push(`<rect class="cward" x="${x0}" y="${y0}" width="${w}" height="${h}"/>`);
  out.push(`<path class="cwater" d="M${x0+w*0.25} ${y0+h*0.2}C${x0+w*0.7} ${y0+h*0.05} ${x0+w*0.95} ${y0+h*0.45} ${x0+w*0.75} ${y0+h*0.75}S${x0+w*0.2} ${y0+h*0.98} ${x0+w*0.2} ${y0+h*0.6}S${x0+w*0.05} ${y0+h*0.3} ${x0+w*0.25} ${y0+h*0.2}Z"/>`);
  lab.push(`<text class="cw st" x="${x0+w/2}" y="${y0+h/2+5}" font-size="11" text-anchor="middle">Qujiang Pool</text>`); }
// Palace City, Imperial City
out.push(`<rect class="cpalace" x="${X(3450+inset)}" y="${Y(inset)}" width="${(2820-2*inset)*s}" height="${(1492-2*inset)*s}"/>`);
lab.push(`<text class="cpl" x="${X(4860)}" y="${Y(746)+6}" font-size="15" text-anchor="middle">Palace City (Taiji Palace)</text>`);
out.push(`<rect class="cimp" x="${X(3450+inset)}" y="${Y(1492+inset)}" width="${(2820-2*inset)*s}" height="${(1843-2*inset)*s}"/>`);
lab.push(`<text class="cpl" x="${X(4860)}" y="${Y(2300)}" font-size="15" text-anchor="middle">Imperial City</text>`);
lab.push(`<text class="csub" x="${X(4860)}" y="${Y(2300)+20}" font-size="11" text-anchor="middle">Government offices, incl. the Court of State Ceremonial</text>`);
lab.push(`<text class="csub" x="${X(4860)}" y="${Y(2300)+34}" font-size="11" text-anchor="middle">and the Bureau of Sacrifices</text>`);
// Vermilion Bird Avenue
lab.push(`<text class="cstreet" x="${X(4860)}" y="${Y(6050)}" font-size="12" text-anchor="middle" transform="rotate(-90 ${X(4860)} ${Y(6050)})">VERMILION BIRD AVENUE</text>`);
// Leyou Plateau
lab.push(`<text class="cterr" x="${X(8570)}" y="${Y(rowS[8])+4}" font-size="11.5" text-anchor="middle">Leyou Plateau</text>`);
// gates
const gates = [
  ["开远门", "w", rowS[2]], ["金光门","w", rowS[4]], ["延平门","w", rowS[8]],
  ["通化门","e", rowS[2]], ["春明门","e", rowS[4]], ["延兴门","e", rowS[8]],
  ["明德门","s", 4860], ["安化门","s", 3800], ["启夏门","s", 5920],
];
const gl = [];
for(const [n,side,v] of gates){
  let x,y,an,tx,ty;
  if(side==="w"){ x=X(0); y=Y(v); tx=x-10; ty=y+4; an="end"; }
  if(side==="e"){ x=X(Wm); y=Y(v); tx=x+10; ty=y+4; an="start"; }
  if(side==="s"){ x=X(v); y=Y(Hm); tx=x; ty=y+20; an="middle"; }
  const key = ["开远门","金光门","春明门","明德门"].includes(n);
  out.push(`<rect class="cgate${key?" key":""}" x="${x-6}" y="${y-6}" width="12" height="12"/>`);
  gl.push(`<text class="cgl${key?" key":""}" x="${tx}" y="${ty}" font-size="${key?13:11.5}" text-anchor="${an}">${en(n)}</text>`);
}
// graves outside the Kaiyuan Gate + the road west
{ const y = Y(rowS[2]); const x = X(0);
  out.push(`<path class="croad" d="M${x-14} ${y}L${x-110} ${y}" marker-end="url(#cArrow)"/>`);
  gl.push(`<text class="cnote" x="${x-62}" y="${y-30}" font-size="11" text-anchor="middle">west to Liangzhou</text>`);
  for(let i=0;i<6;i++){ const cx=x-30-(i%3)*18, cy=y+26+Math.floor(i/3)*16; out.push(`<path class="ccross" d="M${cx} ${cy-5}v10M${cx-4} ${cy-2}h8"/>`); }
  gl.push(`<text class="cnote" x="${x-48}" y="${y+66}" font-size="11" text-anchor="middle">monastery graves</text>`); }
// toward Xiangji Temple
{ const x=X(3800), y=Y(Hm)+30; out.push(`<path class="croad" d="M${X(4860)-8} ${Y(Hm)+8}L${x-60} ${y+22}" marker-end="url(#cArrow)"/>`);
  gl.push(`<text class="cnote" x="${x-70}" y="${y+40}" font-size="12" text-anchor="end">Xiangji Temple: c. 17 km southwest</text>`); }
// numbered badges
const badges = [[1,0,2.88],[2,"g",rowS[2],"w"],[3,1,4.6],[4,1,3.2],[5,7,6.2],[6,9,11.3],[7,2,6.2],[8,"g",rowS[4],"w"],[9,"g",rowS[4],"e"],[10,9,3.3],[11,"imp"],[12,"g",4860,"s"]];
const bOut = [];
for(const b of badges){
  let bx,by;
  if(b[1]==="g"){ if(b[3]==="w"){bx=X(0)+16;by=Y(b[2])-16;} else if(b[3]==="e"){bx=X(Wm)-16;by=Y(b[2])-16;} else {bx=X(b[2])+22;by=Y(Hm)-14;} }
  else if(b[1]==="imp"){ bx=X(3450)+26; by=Y(1492)+26; }
  else { const c=b[1], r=b[2]; bx=X(colX[c])+16; by=Y(rowS[Math.floor(r)] + (rowS[Math.floor(r)+1]-rowS[Math.floor(r)])*(r%1)); }
  bOut.push(`<g class="badge"><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="10"/><text x="${bx.toFixed(1)}" y="${(by+4.3).toFixed(1)}" text-anchor="middle" font-size="12">${b[0]}</text></g>`);
}
// scale bar
const km = 2000*s; const sx = X(Wm)-km-60, sy = Y(Hm)+52;
const scale = `<g class="scale"><path d="M${sx} ${sy}h${km}M${sx} ${sy-5}v5M${sx+km} ${sy-5}v5"/><text x="${sx+km+8}" y="${sy+4}" font-size="12.5">2 km</text></g>`;
const svg = `<svg class="map city" id="svg-m6" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plan of Chang'an"><defs><marker id="cArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5b5852"/></marker></defs>${out.join("")}${lab.join("")}${gl.join("")}${bOut.join("")}${scale}</svg>`;
require("fs").mkdirSync(__dirname+"/out",{recursive:true}); require("fs").writeFileSync(__dirname+"/out/m6.svg", svg);
console.log("m6", W, H, (svg.length/1024).toFixed(0)+"KB");
