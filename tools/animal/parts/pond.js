// 제미나이 연못(둥근 돌 테두리 + 하늘색 물 + 연잎 2장 + 분홍 꽃 + 풀 2포기)을 따라 그림. 좌표 = 1920 기준(원본 2048은 scale(1.0667)로 맞춤)
// 원본 docs/references/farm/pond-gemini.png (2026-12-14 동찬)
const I = "#5e3b2c", st = (w = 12) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// 돌 하나: 상자 [x0, y0, x1, y1] 안의 둥근 덩어리. 아래는 어둡게, 위는 밝게, 금 한 줄
const stone = ([x0, y0, x1, y1, crack]) => {
  const w = x1 - x0, h = y1 - y0, P = (fx, fy) => `${Math.round(x0 + w * fx)} ${Math.round(y0 + h * fy)}`;
  const out = `M${P(.04, .55)} C${P(0, .2)} ${P(.2, .05)} ${P(.45, .02)} C${P(.7, 0)} ${P(.95, .12)} ${P(.98, .45)} C${P(1, .8)} ${P(.85, .98)} ${P(.55, 1)} C${P(.3, 1.01)} ${P(.06, .9)} ${P(.04, .55)} Z`;
  const top = `M${P(.08, .5)} C${P(.06, .2)} ${P(.25, .08)} ${P(.46, .07)} C${P(.7, .05)} ${P(.92, .16)} ${P(.93, .45)} C${P(.8, .62)} ${P(.62, .55)} ${P(.48, .66)} C${P(.33, .76)} ${P(.15, .7)} ${P(.08, .5)} Z`;
  const c = crack ? `<path d="M${P(crack[0], crack[1])} Q${P(crack[0] + .1, crack[1] + .08)} ${P(crack[0] + .22, crack[1] + .12)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>` : "";
  return `<path d="${out}" fill="#968b7e"/><path d="${top}" fill="#ada595"/>${c}<path d="${out}" fill="none" ${st()}/>`;
};
const back = [[750, 553, 1115, 738], [470, 615, 790, 815], [1090, 600, 1370, 772], [318, 742, 565, 935, [.55, .35]], [1305, 690, 1595, 900, [.2, .35]]];
const front = [[272, 885, 515, 1160, [.2, .4]], [1425, 870, 1655, 1135], [380, 1060, 710, 1325, [.2, .35]], [1290, 1040, 1585, 1295, [.65, .3]], [640, 1162, 1050, 1410, [.18, .48]], [1025, 1160, 1365, 1390]];
const pad = (cx, cy, rx, ry, a) => { // 연잎: 타원에 쐐기 홈 하나, 아래에 물그림자
  const n1 = a - .38, n2 = a + .1, p = t => `${Math.round(cx + Math.cos(t) * rx)} ${Math.round(cy + Math.sin(t) * ry)}`;
  const d = `M${cx + Math.round(Math.cos(a) * rx * .1)} ${cy + Math.round(Math.sin(a) * ry * .1)} L${p(n1)} A${rx} ${ry} 0 1 0 ${p(n2)} Z`;
  return `<path d="${d}" transform="translate(0 14)" fill="#6c9cb2"/><path d="${d}" fill="#80a96e" ${st(10)}/>`; };
let petals = ""; for (let i = 0; i < 5; i++) { const t = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 1138 + Math.cos(t) * 38, y = 875 + Math.sin(t) * 33;
  petals += `<ellipse cx="${Math.round(x)}" cy="${Math.round(y)}" rx="25" ry="23" transform="rotate(${Math.round(t * 57.3 + 90)} ${Math.round(x)} ${Math.round(y)})" fill="#f0a7ad" ${st(8)}/>`; }
module.exports = {
  // 물: 연한 하늘색 + 위쪽 가장자리 짙은 띠
  water: `<path d="M470 940 C470 800 650 730 960 722 C1270 715 1455 790 1460 935 C1465 1110 1260 1235 960 1240 C660 1245 465 1110 470 940 Z" fill="#8cb8c9"/>`
    + `<path d="M470 940 C470 800 650 730 960 722 C1270 715 1455 790 1460 935 C1400 850 1250 800 1100 800 C960 800 870 780 760 800 C620 825 520 870 470 940 Z" fill="#6f9fb5"/>`,
  shine: `<path d="M1265 865 Q1310 875 1335 902" fill="none" stroke="#cfe5ee" stroke-width="16" stroke-linecap="round"/><ellipse cx="1353" cy="935" rx="9" ry="12" fill="#cfe5ee"/>`,
  pads: pad(770, 908, 100, 57, .05) + pad(1163, 1035, 103, 62, 3.6),
  flower: petals + `<circle cx="1138" cy="878" r="11" fill="#e98b93"/><path d="M1124 882 Q1138 895 1152 882" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`,
  back: back.map(stone).join(""),
  front: front.map(stone).join(""),
  grass: `<path d="M375 1285 L345 1238 Q365 1245 382 1262 Q360 1215 362 1188 Q392 1215 405 1255 Q415 1225 445 1218 Q435 1250 435 1285 Q405 1290 375 1285 Z" fill="#86b56e" ${st(8)}/>`
    + `<path d="M1460 1298 L1442 1238 Q1462 1250 1475 1268 Q1478 1225 1520 1198 Q1510 1240 1512 1262 Q1530 1250 1548 1248 Q1530 1270 1525 1298 Q1490 1305 1460 1298 Z" fill="#86b56e" ${st(8)}/>`,
};
