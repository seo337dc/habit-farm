// 제미나이 자두 어린 나무·꽃봉오리·수확 나무를 따라 그림. 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·뿌리는 사과 어린 나무(apple-young.js)와 같음. Y자 줄기(가지 3개) + 넓적한 구름 잎 덩어리
// 사용: require('./plum-trees.js').young / .flower / .harvest / .harvested → 부위 객체(open, trunk, roots, ..., close)
const A = require('./apple-young.js');
const I = "#5e3b2c";
const circ = (list, r0 = 0) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + r0}"/>`).join("");
const lines = (br, add, col) => br.map(([w, d]) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w + add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const trunkOf = br => `${lines(br, 24, I)}${lines(br, 0, "#9a6a43")}<path d="M960 1205 C958 1120 960 1050 962 1000" fill="none" stroke="#b07a4c" stroke-width="10" stroke-linecap="round" opacity=".7"/>`;
const base = { open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole, roots: A.roots };
const canopy = (id, blobs, line, fill, dark, shades, his) => ({
  canopyLine: `<g fill="${line}">${circ(blobs, 7)}</g>`,
  canopy: `<g fill="${fill}">${circ(blobs)}</g>`,
  shade: `<clipPath id="${id}">${circ(blobs)}</clipPath><g clip-path="url(#${id})" fill="${dark}">${shades}</g>`,
  hi: `<g fill="#7dbd7f">${his}</g>`,
});
const el = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;

// 어린 나무
const yBr = [[42, "M966 1222 L964 975"], [22, "M958 978 L878 790"], [18, "M966 975 L970 760"], [22, "M974 978 L1055 785"]];
const yBlobs = [[770, 655, 85], [880, 600, 75], [1040, 595, 80], [1170, 640, 85], [1200, 690, 58], [810, 740, 70], [930, 720, 70], [1030, 720, 70], [1140, 750, 65], [975, 640, 80], [805, 760, 60], [1145, 755, 58], [880, 730, 65], [980, 745, 60], [1085, 740, 60], [900, 660, 60], [1060, 660, 60]];
const young = { ...base, trunk: trunkOf(yBr),
  ...canopy("pyy", yBlobs, I, "#4f9a5a", "#3c7f48", el(800, 810, 110, 40) + el(1140, 805, 110, 40) + el(1245, 700, 25, 90) + el(970, 775, 70, 20), el(860, 585, 20, 26) + el(880, 588, 18, 24) + el(1043, 577, 20, 28) + el(1125, 603, 18, 26)),
  close: A.close };

// 꽃봉오리
const fBr = [[42, "M966 1222 L964 960"], [22, "M958 962 L888 800"], [18, "M966 960 L968 775"], [22, "M974 962 L1045 795"]];
const fBlobs = [[760, 640, 75], [870, 590, 75], [1030, 585, 80], [1150, 620, 75], [1190, 680, 65], [740, 700, 55], [820, 760, 70], [940, 740, 70], [1040, 745, 70], [1140, 760, 62], [975, 640, 80], [890, 750, 60], [990, 760, 60], [1090, 755, 60]];
const flw = ([x, y, k = 1]) => { let p = ""; for (let i = 0; i < 5; i++) { const t = (i * 72 - 90) * Math.PI / 180; p += `<circle cx="${(x + Math.cos(t) * 20 * k).toFixed(1)}" cy="${(y + Math.sin(t) * 20 * k).toFixed(1)}" r="${(18 * k).toFixed(1)}" fill="#fdfafd" stroke="#e9dcea" stroke-width="3"/>`; }
  return p + `<circle cx="${x}" cy="${y}" r="${(16 * k).toFixed(1)}" fill="#fdfafd"/><circle cx="${x}" cy="${y}" r="${(10 * k).toFixed(1)}" fill="#cfd56a"/><circle cx="${x}" cy="${y}" r="${(5 * k).toFixed(1)}" fill="#a9b84a"/>`; };
const bud = ([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 12 L0 30" stroke="#2f6e3a" stroke-width="5" stroke-linecap="round"/><ellipse rx="11" ry="14" fill="#f6f2dc" stroke="#7a8a4a" stroke-width="3"/><path d="M-9 8 Q0 18 9 8" fill="#4f9a45"/></g>`;
const flower = { ...base, trunk: trunkOf(fBr),
  ...canopy("pyf", fBlobs, "#2e6b3e", "#4f9a5a", "#3c7f48", el(820, 830, 110, 40) + el(1140, 820, 100, 40) + el(1250, 690, 22, 90), el(845, 548, 16, 20)),
  flowers: [[722, 627], [780, 610], [862, 595], [908, 566], [1055, 575], [1090, 595, .9], [1148, 598], [1185, 628], [850, 700], [1080, 725]].map(flw).join("") + [[762, 692, -40], [795, 740, 20], [825, 770, 10], [945, 665, 30], [912, 742, -30], [1020, 685, -40], [1100, 660, 20], [1120, 765, 10], [1210, 692, -60]].map(bud).join(""),
  close: A.close };

// 수확 가능
const hBr = [[42, "M966 1222 L964 960"], [22, "M958 962 L888 820"], [18, "M966 960 L968 800"], [22, "M974 962 L1045 820"]];
const hBlobs = [[745, 690, 95], [860, 610, 80], [980, 575, 75], [1090, 610, 80], [1200, 670, 80], [850, 760, 85], [990, 740, 90], [1120, 760, 80], [700, 690, 50], [1230, 700, 48], [930, 600, 60], [1150, 610, 55]];
const plum = ([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="30" ry="36" fill="#8a3d8b" stroke="#4a1d4f" stroke-width="5"/><path d="M8 -32 C20 -10 20 14 8 34" fill="none" stroke="#5e2a62" stroke-width="4" stroke-linecap="round"/><ellipse cx="-14" cy="-8" rx="6" ry="12" fill="#c58ac8"/><path d="M0 -34 L6 -50" stroke="#7a5a2c" stroke-width="5" stroke-linecap="round"/></g>`;
const harvested = { ...base, trunk: trunkOf(hBr),
  ...canopy("pyh", hBlobs, "#2e6b3e", "#4f9a5a", "#3c7f48", el(760, 790, 110, 40) + el(990, 840, 140, 30) + el(1170, 830, 110, 40) + el(1270, 700, 30, 100), el(780, 590, 18, 24) + el(845, 575, 16, 22) + el(930, 555, 16, 22) + el(968, 550, 16, 22) + el(1035, 560, 16, 22) + el(1085, 580, 16, 22) + el(1125, 600, 16, 22)),
  close: A.close };
const harvest = { ...harvested,
  shade: harvested.shade.replace(/pyh/g, "pyp"), canopyLine: harvested.canopyLine, 
  plumsBehind: [[733, 800], [848, 885], [1092, 875], [1200, 805]].map(plum).join(""),
  plums: [[722, 652], [797, 680], [885, 603], [960, 682], [1055, 620], [1150, 695], [1208, 655], [872, 755], [1063, 760]].map(plum).join(""),
  close: A.close };
module.exports = { young, flower, harvest, harvested,
  order: { young: ["open", "trunk", "roots", "canopyLine", "canopy", "shade", "hi", "close"],
    flower: ["open", "trunk", "roots", "canopyLine", "canopy", "shade", "hi", "flowers", "close"],
    harvest: ["open", "trunk", "roots", "plumsBehind", "canopyLine", "canopy", "shade", "hi", "plums", "close"],
    harvested: ["open", "trunk", "roots", "canopyLine", "canopy", "shade", "hi", "close"] } };
