// 제미나이 포도 어린 나무·꽃봉오리·수확 나무(나무 시렁 포함)를 따라 그림. 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 시렁(기둥 2개 + 위 가로대 + 버팀대)과 시렁에 감긴 덩굴은 움직이지 않게 둔덕 쪽(mound)에 그림.
// 나무(꼬인 줄기 + 포도잎, 잎 덩어리, 꽃·포도송이)는 tree 쪽.
// 사용: require('./grape-trees.js') → { trellis, vines, young, flower, harvest, harvested } (각 단계는 부위 객체 + order)
const A = require('./apple-young.js');
const I = "#5e3b2c", G_LINE = "#2e6b3e";
const n = v => +v.toFixed(1);
const lines = (br, add, col) => br.map(([w, d]) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w + add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");

// 포도잎: 다섯 갈래 + 톱니, 잎자루 쪽이 패임. (cx, cy) 가운데, r 크기, rot 잎 끝 방향(0 = 위, 시계 방향 +)
function leafPath(cx, cy, r, rot) {
  const pts = [];
  const lobes = [0, 62, -62, 128, -128];
  for (let i = 0; i < 72; i++) {
    const a = i * 5 - 180;                      // -180 ~ 175, 0 = 잎 끝
    let f = .66;
    for (const L of lobes) { const d = Math.abs(a - L); f = Math.max(f, 1 - (L === 0 ? .9 : 1) * Math.pow(d / 36, 1.6) * .34); }
    if (Math.abs(a) > 160) f = .3 + (180 - Math.abs(a)) / 20 * .28; // 잎자루 쪽 패임
    f += (i % 2 ? .03 : -.015);                  // 톱니
    const t = (a + rot - 90) * Math.PI / 180;
    pts.push([cx + Math.cos(t) * r * f, cy + Math.sin(t) * r * f]);
  }
  return "M" + pts.map(p => `${n(p[0])} ${n(p[1])}`).join(" L") + " Z";
}
function leaf([cx, cy, r0, rot], fill = "#5aa850") {
  const r = r0 * 1.15;
  const t = d => (d + rot - 90) * Math.PI / 180;
  const at = (d, k) => `${n(cx + Math.cos(t(d)) * r * k)} ${n(cy + Math.sin(t(d)) * r * k)}`;
  const base = at(180, .25);
  const veins = [0, 62, -62, 128, -128].map(d => `M${base} L${at(d, .72)}`).join(" ");
  return `<path d="${leafPath(cx, cy, r, rot)}" fill="${fill}" stroke="${G_LINE}" stroke-width="9" stroke-linejoin="round"/>` +
    `<path d="${leafPath(cx + Math.cos(t(-40)) * r * .12, cy + Math.sin(t(-40)) * r * .12, r * .55, rot)}" fill="#7dbd6a" opacity=".55"/>` +
    `<path d="${veins}" fill="none" stroke="${G_LINE}" stroke-width="5" stroke-linecap="round" opacity=".75"/>`;
}

// ── 시렁 (둔덕 쪽, 움직이지 않음) ──
const W1 = "#b77a45", W2 = "#cf9358", W3 = "#9a6236";
const post = x => `<rect x="${x}" y="500" width="60" height="740" rx="6" fill="${W1}" stroke="${I}" stroke-width="10"/>` +
  `<rect x="${x + 40}" y="505" width="15" height="730" fill="${W3}"/>` +
  `<path d="M${x} 500 L${x + 12} 488 L${x + 66} 488 L${x + 60} 500 Z" fill="${W2}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>` +
  `<path d="M${x + 18} 760 C${x + 22} 800 ${x + 20} 840 ${x + 16} 870 M${x + 24} 1010 C${x + 26} 1050 ${x + 25} 1090 ${x + 22} 1120" fill="none" stroke="${W3}" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M${x - 22} 1240 C${x - 8} 1222 ${x + 4} 1226 ${x + 10} 1236 M${x + 52} 1236 C${x + 60} 1224 ${x + 74} 1222 ${x + 86} 1238" fill="none" stroke="${I}" stroke-width="9" stroke-linecap="round"/>`;
const brace = ([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${I}" stroke-width="44" stroke-linecap="butt"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${W1}" stroke-width="28"/>`;
const block = pts => `<path d="M${pts.map(p => p.join(" ")).join(" L")} Z" fill="${W2}" stroke="${I}" stroke-width="9" stroke-linejoin="round"/>`;
const trellis = post(689) + post(1171) +
  brace([742, 735, 852, 622]) + brace([1178, 735, 1068, 622]) +
  `<rect x="630" y="562" width="662" height="60" rx="12" fill="${W1}" stroke="${I}" stroke-width="10"/>` +
  `<path d="M640 576 L1282 576" stroke="${W2}" stroke-width="12" stroke-linecap="round"/>` +
  `<path d="M760 600 C800 598 840 602 880 600 M1010 604 C1050 602 1090 606 1130 603" fill="none" stroke="${W3}" stroke-width="6" stroke-linecap="round"/>` +
  `<circle cx="708" cy="598" r="9" fill="${W3}" stroke="${I}" stroke-width="6"/><circle cx="1212" cy="598" r="9" fill="${W3}" stroke="${I}" stroke-width="6"/>` +
  block([[810, 570], [835, 542], [852, 548], [852, 596], [812, 597]]) +
  block([[947, 545], [954, 538], [972, 538], [974, 597], [947, 597]]) +
  block([[1110, 570], [1085, 542], [1068, 548], [1068, 596], [1108, 597]]);

// 시렁에 감긴 덩굴 + 작은 잎(꽃봉오리·수확 단계, 움직이지 않음)
const VINE = [
  "M650 805 C628 800 628 778 648 778 C668 782 668 805 690 790 C712 760 700 720 730 690 C760 655 760 620 775 590",
  "M775 590 C800 570 815 560 830 575",
  "M848 590 C880 560 905 555 930 552 C950 552 960 560 975 560",
  "M1012 640 C1040 600 1060 570 1090 556 C1110 548 1118 535 1125 520",
  "M1165 620 C1185 650 1200 690 1205 740 C1210 770 1230 790 1255 790 C1275 788 1275 765 1255 762",
  "M1205 715 C1225 708 1245 708 1262 712",
  "M700 742 C690 735 675 728 660 722",
];
const vines = `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="${G_LINE}" stroke-width="18">${VINE.map(d => `<path d="${d}"/>`).join("")}</g><g stroke="#4f9a45" stroke-width="8">${VINE.map(d => `<path d="${d}"/>`).join("")}</g></g>` +
  [[753, 585, 42, -20], [887, 532, 38, 10], [1033, 607, 44, -10], [1122, 522, 42, 20], [647, 717, 40, -70], [1278, 712, 40, 70]].map(l => leaf(l)).join("");

const mound = { open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole };
const trunkPart = br => `${lines(br, 22, I)}${lines(br, 0, "#9a6a43")}` +
  `<path d="M948 1212 C935 1160 975 1110 955 1040" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round" opacity=".7"/>` +
  `<path d="M962 1200 C975 1150 945 1100 962 1050" fill="none" stroke="#b9875a" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
const BR = [[38, "M950 1218 C935 1160 972 1100 958 1030"], [22, "M958 1030 C930 990 880 962 790 948"], [16, "M905 975 C895 945 880 925 868 900"],
  [22, "M958 1030 C990 985 1040 960 1125 942"], [16, "M1012 972 C1015 950 1020 930 1028 910"]];
const trunk = trunkPart(BR);

// 어린 나무: 포도잎 7장
const youngLeaves = [[753, 948, 52, -70], [860, 877, 58, -15], [838, 1023, 56, 200], [984, 903, 48, -30], [1056, 886, 58, 12], [1162, 943, 52, 72], [1073, 1019, 56, 165]];
const young = { ...mound, trunk, roots: A.roots, leaves: youngLeaves.map(l => leaf(l)).join(""), close: A.close };

// 꽃봉오리·수확: 뒤쪽 잎 덩어리(구름 모양) + 앞쪽 포도잎
const blobs = [[800, 760, 70], [900, 728, 80], [1000, 720, 80], [1100, 738, 75], [1170, 790, 60], [760, 830, 62], [850, 840, 80], [980, 830, 90], [1110, 840, 80], [1200, 860, 60], [930, 780, 70], [1050, 790, 70]];
const circ = (list, r0 = 0) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + r0}"/>`).join("");
const el = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const backLeaves = [[790, 760, 48, -30], [905, 728, 50, 0], [1010, 722, 50, 15], [1120, 745, 46, 35], [950, 820, 48, 0], [860, 800, 44, -20], [1070, 820, 46, 20]];
const bush = (id) => ({
  canopyLine: `<g fill="${G_LINE}">${circ(blobs, 9)}</g>`,
  canopy: `<g fill="#55a24e">${circ(blobs)}</g>`,
  shade: `<clipPath id="${id}">${circ(blobs)}</clipPath><g clip-path="url(#${id})"><g fill="#3f8a42">${el(980, 920, 260, 60)}</g>${backLeaves.map(l => leaf(l, "#62ad55")).join("")}</g>`,
});
const frontLeaves = [[647, 912, 56, -60], [678, 1019, 52, -120], [762, 948, 62, -25], [847, 868, 60, -10], [838, 1023, 58, 200], [918, 900, 48, 10],
  [984, 885, 56, -15], [1042, 877, 60, 20], [1140, 860, 50, 30], [1158, 943, 58, 55], [1273, 894, 56, 70], [1256, 1001, 56, 120], [1073, 1019, 58, 165]];
const front = frontLeaves.map(l => leaf(l)).join("");
const tendrils = `<g fill="none" stroke="#4f9a45" stroke-width="7" stroke-linecap="round"><path d="M655 1060 C650 1090 640 1110 650 1125 C665 1140 680 1120 665 1110"/><path d="M1290 1040 C1300 1070 1290 1095 1278 1100 C1262 1102 1262 1082 1278 1085"/></g>`;

const flw = ([x, y, k = 1]) => {
  let p = "";
  for (let i = 0; i < 5; i++) { const t = (i * 72 - 90) * Math.PI / 180; p += `<circle cx="${n(x + Math.cos(t) * 21 * k)}" cy="${n(y + Math.sin(t) * 21 * k)}" r="${n(16 * k)}"/>`; }
  return `<g fill="#fbf7e4" stroke="#c9c08a" stroke-width="5">${p}</g><circle cx="${x}" cy="${y}" r="${n(17 * k)}" fill="#fbf7e4"/><circle cx="${x}" cy="${y}" r="${n(10 * k)}" fill="#e2b85a"/>` +
    `<g stroke="#d6a94a" stroke-width="3" stroke-linecap="round">${[0, 1, 2, 3, 4].map(i => { const t = (i * 72 - 54) * Math.PI / 180; return `<path d="M${n(x + Math.cos(t) * 11 * k)} ${n(y + Math.sin(t) * 11 * k)} L${n(x + Math.cos(t) * 20 * k)} ${n(y + Math.sin(t) * 20 * k)}"/>`; }).join("")}</g>`;
};
const flowers = [[882, 708], [873, 761, .9], [811, 783], [678, 890], [660, 970], [1024, 717, .85], [1069, 726], [1127, 766], [1109, 810], [1220, 846], [1220, 966]].map(flw).join("");

// 포도송이: (x, 꼭대기 y), 줄마다 알 수 [4,4,3,3,2,1]
const bunch = ([x, y]) => {
  const rows = [4, 4, 3, 3, 2, 1], dx = 27, dy = 21, r = 16;
  let back = "", fr = "";
  rows.forEach((c, j) => { for (let i = 0; i < c; i++) {
    const bx = x + (i - (c - 1) / 2) * dx + (j % 2 ? 3 : -3), by = y + 14 + j * dy;
    const b = `<circle cx="${n(bx)}" cy="${n(by)}" r="${r}" fill="${(i + j) % 3 === 0 ? "#6a35a0" : "#8150b8"}" stroke="#3d1f5c" stroke-width="5"/><ellipse cx="${n(bx - 5)}" cy="${n(by - 6)}" rx="5" ry="3.5" fill="#c9a6ee" opacity=".85"/>`;
    if (j % 2) fr += b; else back += b;
  } });
  return `<path d="M${x} ${y - 22} L${x} ${y + 6}" stroke="#2f6e3a" stroke-width="7" stroke-linecap="round"/>${back}${fr}`;
};
const grapes = [[887, 645], [1038, 650], [789, 779], [1128, 774], [673, 881], [1233, 868], [1087, 979], [722, 1041], [1200, 1037]].map(bunch).join("");

const flower = { ...mound, trellis: "", trunk, roots: A.roots, ...bush("gfb"), front, tendrils, flowers, close: A.close };
const harvested = { ...mound, trunk, roots: A.roots, ...bush("ghb"), front, tendrils, close: A.close };
const harvest = { ...harvested, shade: harvested.shade.replace(/ghb/g, "ghp"), grapes, close: A.close };
delete flower.trellis;
module.exports = { trellis, vines, young, flower, harvest, harvested,
  order: { young: ["trunk", "roots", "leaves"],
    flower: ["trunk", "roots", "canopyLine", "canopy", "shade", "front", "tendrils", "flowers"],
    harvest: ["trunk", "roots", "canopyLine", "canopy", "shade", "front", "tendrils", "grapes"],
    harvested: ["trunk", "roots", "canopyLine", "canopy", "shade", "front", "tendrils"] } };
