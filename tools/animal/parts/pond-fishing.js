// 낚시터 연못(연못 업그레이드, 2026-12-14 동찬 새 그림): docs/references/farm/pond-fishing-gemini.png 를 따라 그림. 좌표 = 원본 2048 기준
// 돌 테두리·물·반짝임은 새 연못(pond-big.js)과 같음(오른쪽 아래 돌 2개는 데크에 가려 빠지고 작은 돌 하나).
// 연잎 3장·벚꽃 모양 꽃 1송이는 자리가 다름. 데크(판자 5장·기둥 4개)·낚싯대·찌·양동이·밧줄은 새로 그림(낚싯대·찌·양동이 모양은 fishing.js)
const F = require("./fishing.js");
const I = "#5e3b2c", st = (w = 13) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const stone = ([x0, y0, x1, y1, crack]) => {
  const w = x1 - x0, h = y1 - y0, P = (fx, fy) => `${Math.round(x0 + w * fx)} ${Math.round(y0 + h * fy)}`;
  const out = `M${P(.04, .55)} C${P(0, .2)} ${P(.2, .05)} ${P(.45, .02)} C${P(.7, 0)} ${P(.95, .12)} ${P(.98, .45)} C${P(1, .8)} ${P(.85, .98)} ${P(.55, 1)} C${P(.3, 1.01)} ${P(.06, .9)} ${P(.04, .55)} Z`;
  const top = `M${P(.08, .5)} C${P(.06, .2)} ${P(.25, .08)} ${P(.46, .07)} C${P(.7, .05)} ${P(.92, .16)} ${P(.93, .45)} C${P(.8, .62)} ${P(.62, .55)} ${P(.48, .66)} C${P(.33, .76)} ${P(.15, .7)} ${P(.08, .5)} Z`;
  const c = crack ? `<path d="M${P(crack[0], crack[1])} Q${P(crack[0] + .1, crack[1] + .08)} ${P(crack[0] + .22, crack[1] + .12)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>` : "";
  return `<path d="${out}" fill="#968b7e"/><path d="${top}" fill="#b3aa9b"/>${c}<path d="${out}" fill="none" ${st()}/>`;
};
const back = [[867, 573, 1133, 723, [.15, .5]], [683, 608, 885, 747, [.5, .55]], [1110, 603, 1320, 735, [.2, .45]], [1290, 642, 1508, 780, [.25, .4]],
  [498, 648, 728, 803, [.6, .45]], [1433, 702, 1680, 882, [.2, .35]], [357, 743, 570, 897], [1593, 813, 1785, 963, [.2, .3]], [252, 825, 458, 972, [.55, .4]]];
const side = [[1658, 927, 1800, 1077, [.15, .3]], [207, 938, 393, 1103], [228, 1058, 438, 1260, [.2, .35]], [1613, 1050, 1785, 1230, [.5, .35]], [1370, 1290, 1480, 1420]];
const front = [[323, 1182, 585, 1377, [.15, .3]], [525, 1290, 773, 1440, [.5, .55]], [1208, 1328, 1425, 1482, [.15, .5]],
  [728, 1350, 968, 1497, [.15, .45]], [948, 1347, 1227, 1500, [.6, .45]]];
const pad = (cx, cy, rx, ry, a) => {
  const n1 = a - .38, n2 = a + .1, p = t => `${Math.round(cx + Math.cos(t) * rx)} ${Math.round(cy + Math.sin(t) * ry)}`;
  const d = `M${cx + Math.round(Math.cos(a) * rx * .1)} ${cy + Math.round(Math.sin(a) * ry * .1)} L${p(n1)} A${rx} ${ry} 0 1 0 ${p(n2)} Z`;
  return `<path d="${d}" transform="translate(0 14)" fill="#6c9cb2"/><path d="${d}" fill="#80a96e" ${st(11)}/>`; };
const grass = (x, y, s, flip) => `<path d="M-48 0 L-62 -62 Q-40 -50 -28 -30 Q-36 -95 -10 -128 Q6 -80 2 -38 Q18 -100 60 -140 Q44 -78 26 -30 Q46 -52 74 -56 Q52 -28 46 0 Q0 6 -48 0 Z" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" fill="#86b56e" ${st(8)}/>`;
const arc = (x, y, w, s = 1) => `<path d="M${x} ${y} q${w / 2} ${10 * s} ${w} 0" fill="none" stroke="#d6eaf1" stroke-width="7" stroke-linecap="round"/>`;
// 벚꽃 모양 꽃: 끝이 살짝 파인 꽃잎 5장 + 웃는 얼굴
let blossom = ""; const BX = 850, BY = 917;
for (let i = 0; i < 5; i++) { const t = -Math.PI / 2 + i * 2 * Math.PI / 5, deg = Math.round(t * 57.3 + 90);
  blossom += `<path d="M0 0 C-34 -14 -30 -50 -8 -56 L0 -46 L8 -56 C30 -50 34 -14 0 0 Z" transform="translate(${BX} ${BY}) rotate(${deg})" fill="#f2a9b0" ${st(7)}/>`; }
blossom = `<ellipse cx="${BX}" cy="${BY + 30}" rx="50" ry="14" fill="#6f9fb5" opacity=".7"/>` + blossom
  + `<circle cx="${BX - 10}" cy="${BY - 5}" r="4" fill="${I}"/><circle cx="${BX + 10}" cy="${BY - 5}" r="4" fill="${I}"/><path d="M${BX - 8} ${BY + 5} q8 8 16 0" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`;
// 데크: 위 판자 면 네 꼭짓점(왼쪽 끝 앞 L, 왼쪽 끝 뒤 B, 오른쪽 끝 앞 FR, 오른쪽 끝 뒤 BR). 판자 5장은 긴 쪽(L→FR)을 5등분
const L = [1121, 1100], B = [1319, 1001], FR = [1527, 1317], BR = [1725, 1218], N = 5, TH = 26;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t].map(Math.round), J = a => a.map(p => p.join(" ")).join(" L");
let planks = "";
for (let i = 0; i < N; i++) {
  const g = 4, a = lerp(L, FR, i / N), b = lerp(B, BR, i / N), c = lerp(B, BR, (i + 1) / N), d = lerp(L, FR, (i + 1) / N);
  const a2 = [a[0] + g, a[1] + 2], b2 = [b[0] + g, b[1] + 2], c2 = [c[0] - g, c[1] - 2], d2 = [d[0] - g, d[1] - 2], dn = p => [p[0], p[1] + TH];
  planks += `<path d="M${J([a2, d2, dn(d2), dn(a2)])} Z" fill="#9a6a45" ${st(10)}/>`;                 // 앞으로 보이는 긴 옆면
  if (i === 0) planks += `<path d="M${J([b2, a2, dn(a2), dn(b2)])} Z" fill="#a8744c" ${st(10)}/>`;      // 왼쪽 끝면
  if (i === N - 1) planks += `<path d="M${J([d2, c2, dn(c2), dn(d2)])} Z" fill="#a8744c" ${st(10)}/>`;  // 오른쪽 끝면
  planks += `<path d="M${J([a2, b2, c2, d2])} Z" fill="#c8915f" ${st(10)}/>`;
  const m = (p, q, t) => lerp(p, q, t), s1 = m(m(a2, d2, .3), m(b2, c2, .3), .2), e1 = m(m(a2, d2, .4), m(b2, c2, .4), .55);
  planks += `<path d="M${s1.join(" ")} L${e1.join(" ")}" stroke="#a8744c" stroke-width="5" stroke-linecap="round" fill="none"/>`;
}
const post = (x, y0, y1, r) => { const ry = r * .52;
  return `<path d="M${x - r} ${y0} L${x - r} ${y1} A${r} ${ry} 0 0 0 ${x + r} ${y1} L${x + r} ${y0} Z" fill="#9a6a45"/>` +
    `<path d="M${x + r * .35} ${y0 + 14} L${x + r * .35} ${y1}" stroke="#7d5235" stroke-width="5" stroke-linecap="round" fill="none"/>` +
    `<path d="M${x - r} ${y0} L${x - r} ${y1} A${r} ${ry} 0 0 0 ${x + r} ${y1} L${x + r} ${y0}" fill="none" ${st(10)}/>` +
    `<ellipse cx="${x}" cy="${y0}" rx="${r}" ry="${ry}" fill="#d9a878" ${st(10)}/><path d="M${x - r * .3} ${y0} a${r * .3} ${ry * .4} 0 1 1 ${r * .45} ${ry * .15}" fill="none" stroke="#9a6a45" stroke-width="4" stroke-linecap="round"/>`; };
// 밧줄 뭉치
const rope = `<ellipse cx="1470" cy="1188" rx="44" ry="22" fill="#d8b98a" ${st(8)}/><ellipse cx="1470" cy="1184" rx="30" ry="14" fill="none" stroke="${I}" stroke-width="5"/><ellipse cx="1470" cy="1181" rx="16" ry="7" fill="#c8915f" stroke="${I}" stroke-width="5"/>`
  + `<path d="M1428 1196 C1410 1204 1395 1196 1385 1204" fill="none" stroke="${I}" stroke-width="16" stroke-linecap="round"/><path d="M1428 1196 C1410 1204 1395 1196 1385 1204" fill="none" stroke="#d8b98a" stroke-width="8" stroke-linecap="round"/>`;
const rod = s => `<g transform="translate(638 508) scale(.65)">${s}</g>`;     // fishing.js 낚싯대를 줄여 데크 왼쪽에 기대 놓음(끝 1100,849)
const pail = s => `<g transform="translate(727 580) scale(.55)">${s}</g>`;    // fishing.js 양동이(데크 오른쪽 뒤)
const flt = s => `<g transform="translate(497 444) scale(.75)">${s}</g>`;     // 찌(물 위 1039,1070)
module.exports = {
  grassBack: grass(450, 748, .95) + grass(1545, 700, .95, true),
  water: `<ellipse cx="1012" cy="1040" rx="660" ry="330" fill="#8cb8c9"/>`
    + `<path d="M352 1040 C352 870 640 710 1012 710 C1384 710 1672 870 1672 1000 C1560 880 1330 800 1012 800 C720 800 500 870 430 990 C400 1060 410 1140 470 1200 C390 1160 352 1100 352 1040 Z" fill="#6f9fb5"/>`,
  shine: `<path d="M722 872 Q780 846 846 840" fill="none" stroke="#d6eaf1" stroke-width="16" stroke-linecap="round"/><ellipse cx="900" cy="838" rx="16" ry="9" fill="#d6eaf1"/>`
    + `<path d="M752 1200 Q785 1215 815 1214" fill="none" stroke="#d6eaf1" stroke-width="9" stroke-linecap="round"/>`
    + `<path d="M738 1058 q14 22 -6 44 M752 1040 q20 30 -8 62" fill="none" stroke="#d6eaf1" stroke-width="7" stroke-linecap="round"/>`
    + arc(1000, 1090, 30) + arc(1060, 1092, 30) + arc(1010, 1108, 70) + arc(1115, 1205, 40) + arc(1110, 1222, 70),
  pads: pad(629, 1035, 96, 55, 0) + pad(821, 1136, 70, 42, -.55) + pad(1278, 890, 47, 30, 2.3),
  flower: blossom,
  back: back.map(stone).join(""),
  side: side.map(stone).join(""),
  line: `<path d="M1100 849 C1085 920 1062 990 1040 1048" fill="none" stroke="${I}" stroke-width="5"/>`,
  float: flt(F.float.replace(/<path d="M322 385[^>]*\/>/, "")),
  deckBack: post(1362, 980, 1020, 24),
  deck: planks + `<ellipse cx="1441" cy="1130" rx="62" ry="22" fill="#a8744c" opacity=".7"/>`,
  pail: pail(F.bucket),
  rope,
  rod: rod(F.rod),
  posts: post(1164, 1085, 1205, 24) + post(1486, 1257, 1400, 24) + post(1689, 1141, 1280, 22),
  front: front.map(stone).join("") + grass(505, 1440, 1) + grass(1735, 1295, .45) + grass(1505, 1412, .5, true),
};
