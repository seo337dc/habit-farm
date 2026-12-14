// 새 연못(더 큰 타원 연못, 2026-12-14 동찬): 제미나이 그림 docs/references/farm/pond-big-gemini.png 를 따라 그림. 좌표 = 원본 2048 기준
// 둥근 돌 20개 테두리 + 하늘색 물(위·왼쪽 안쪽 짙은 띠) + 연잎 3장 + 분홍 연꽃 + 풀 3포기 + 물 반짝임
const I = "#5e3b2c", st = (w = 13) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const stone = ([x0, y0, x1, y1, crack]) => { // 상자 안의 둥근 돌: 아래는 어둡게, 위는 밝게, 금 한 줄
  const w = x1 - x0, h = y1 - y0, P = (fx, fy) => `${Math.round(x0 + w * fx)} ${Math.round(y0 + h * fy)}`;
  const out = `M${P(.04, .55)} C${P(0, .2)} ${P(.2, .05)} ${P(.45, .02)} C${P(.7, 0)} ${P(.95, .12)} ${P(.98, .45)} C${P(1, .8)} ${P(.85, .98)} ${P(.55, 1)} C${P(.3, 1.01)} ${P(.06, .9)} ${P(.04, .55)} Z`;
  const top = `M${P(.08, .5)} C${P(.06, .2)} ${P(.25, .08)} ${P(.46, .07)} C${P(.7, .05)} ${P(.92, .16)} ${P(.93, .45)} C${P(.8, .62)} ${P(.62, .55)} ${P(.48, .66)} C${P(.33, .76)} ${P(.15, .7)} ${P(.08, .5)} Z`;
  const c = crack ? `<path d="M${P(crack[0], crack[1])} Q${P(crack[0] + .1, crack[1] + .08)} ${P(crack[0] + .22, crack[1] + .12)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>` : "";
  return `<path d="${out}" fill="#968b7e"/><path d="${top}" fill="#b3aa9b"/>${c}<path d="${out}" fill="none" ${st()}/>`;
};
// 뒤쪽(위) 돌 → 옆 → 앞쪽 돌 순서로 그림(앞 돌이 뒤 돌을 덮음)
const back = [[867, 573, 1133, 723, [.15, .5]], [683, 608, 885, 747, [.5, .55]], [1110, 603, 1320, 735, [.2, .45]], [1290, 642, 1508, 780, [.25, .4]],
  [498, 648, 728, 803, [.6, .45]], [1433, 702, 1680, 882, [.2, .35]], [357, 743, 570, 897], [1593, 813, 1785, 963, [.2, .3]], [252, 825, 458, 972, [.55, .4]]];
const side = [[1658, 927, 1800, 1077, [.15, .3]], [207, 938, 393, 1103], [228, 1058, 438, 1260, [.2, .35]], [1613, 1050, 1785, 1230, [.5, .35]], [1545, 1173, 1728, 1335]];
const front = [[323, 1182, 585, 1377, [.15, .3]], [1373, 1245, 1613, 1428, [.55, .3]], [525, 1290, 773, 1440, [.5, .55]], [1208, 1328, 1425, 1482, [.15, .5]],
  [728, 1350, 968, 1497, [.15, .45]], [948, 1347, 1227, 1500, [.6, .45]]];
const pad = (cx, cy, rx, ry, a) => { // 연잎: 타원에 쐐기 홈 하나(a = 홈 방향), 아래에 물그림자
  const n1 = a - .38, n2 = a + .1, p = t => `${Math.round(cx + Math.cos(t) * rx)} ${Math.round(cy + Math.sin(t) * ry)}`;
  const d = `M${cx + Math.round(Math.cos(a) * rx * .1)} ${cy + Math.round(Math.sin(a) * ry * .1)} L${p(n1)} A${rx} ${ry} 0 1 0 ${p(n2)} Z`;
  return `<path d="${d}" transform="translate(0 14)" fill="#6c9cb2"/><path d="${d}" fill="#80a96e" ${st(11)}/>`; };
// 연꽃: 바깥 꽃잎 5장 + 안쪽 꽃잎 3장(뾰족한 잎 모양), 아래 물결
const petal = (x, y, len, wid, deg, fill) => `<path d="M0 0 C${-wid} ${-len * .35} ${-wid * .6} ${-len * .8} 0 ${-len} C${wid * .6} ${-len * .8} ${wid} ${-len * .35} 0 0 Z" transform="translate(${x} ${y}) rotate(${deg})" fill="${fill}" ${st(7)}/>`;
const lotus = (cx, cy) => [[-80, 62], [80, 62], [-48, 72], [48, 72], [-20, 78], [20, 78], [0, 80]].map(([d, l], i) => petal(cx, cy, l, 30, d, i < 2 ? "#e99aa2" : "#f2b2b8")).join("")
  + petal(cx - 22, cy - 6, 55, 24, -18, "#f6c2c6") + petal(cx + 22, cy - 6, 55, 24, 18, "#f6c2c6") + petal(cx, cy - 10, 62, 26, 0, "#f8cdd0");
const grass = (x, y, s, flip) => `<path d="M-48 0 L-62 -62 Q-40 -50 -28 -30 Q-36 -95 -10 -128 Q6 -80 2 -38 Q18 -100 60 -140 Q44 -78 26 -30 Q46 -52 74 -56 Q52 -28 46 0 Q0 6 -48 0 Z" transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" fill="#86b56e" ${st(8)}/>`;
const ripple = (x, y, w, s = 1) => `<path d="M${x} ${y} q${w / 2} ${10 * s} ${w} 0" fill="none" stroke="#d6eaf1" stroke-width="7" stroke-linecap="round"/>`;
module.exports = {
  grassBack: grass(450, 748, .95) + grass(1545, 700, .95, true),
  water: `<ellipse cx="1012" cy="1040" rx="660" ry="330" fill="#8cb8c9"/>`
    + `<path d="M352 1040 C352 870 640 710 1012 710 C1384 710 1672 870 1672 1000 C1560 880 1330 800 1012 800 C720 800 500 870 430 990 C400 1060 410 1140 470 1200 C390 1160 352 1100 352 1040 Z" fill="#6f9fb5"/>`,
  shine: `<path d="M722 872 Q780 846 846 840" fill="none" stroke="#d6eaf1" stroke-width="16" stroke-linecap="round"/><ellipse cx="900" cy="838" rx="16" ry="9" fill="#d6eaf1"/>`
    + `<path d="M752 1200 Q785 1215 815 1214" fill="none" stroke="#d6eaf1" stroke-width="9" stroke-linecap="round"/>`
    + ripple(1118, 935, 34, -1) + ripple(1300, 935, 34, -1) + ripple(1185, 978, 70) + ripple(705, 1080, 50, 1.5) + ripple(1135, 1170, 0) ,
  pads: pad(622, 1032, 93, 55, 0) + pad(1425, 1005, 85, 45, 3.3) + pad(1242, 1185, 96, 55, -2.3)
    + `<path d="M1150 1150 q-12 20 0 42" fill="none" stroke="#d6eaf1" stroke-width="7" stroke-linecap="round"/><path d="M1352 1170 q12 20 0 42" fill="none" stroke="#d6eaf1" stroke-width="7" stroke-linecap="round"/>`,
  flower: `<g transform="translate(1222 925) scale(1.25) translate(-1222 -925)">${lotus(1222, 925)}</g>`,
  back: back.map(stone).join(""),
  side: side.map(stone).join(""),
  front: front.map(stone).join("") + grass(505, 1440, 1),
};
