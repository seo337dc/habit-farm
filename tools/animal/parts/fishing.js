// 제미나이 낚시터(나무 데크 판자 5장 + 기둥 4개 + 대나무 낚싯대·빨간 찌 + 나무 양동이와 물고기)를 따라 그림.
// 좌표 = 원본 2048 기준. 원본 docs/references/farm/fishing-gemini.png (2026-12-14 동찬)
const I = "#5e3b2c", st = (w = 12) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const T = s => `<g transform="translate(400 480)">${s}</g>`; // 아래 숫자는 원본에서 (400, 480)을 뺀 자리
const P = a => a.map(p => p.join(" ")).join(" L");
// 기둥: 가운데 x, 윗면 y, 아랫면 y, 반지름
const post = (x, y0, y1, r) => {
  const ry = r * .52;
  return `<path d="M${x - r} ${y0} L${x - r} ${y1} A${r} ${ry} 0 0 0 ${x + r} ${y1} L${x + r} ${y0} Z" fill="#9a6a45"/>` +
    `<path d="M${x + r * .35} ${y0 + 20} L${x + r * .35} ${y1}" stroke="#7d5235" stroke-width="6" stroke-linecap="round" fill="none"/>` +
    `<path d="M${x - r * .5} ${y0 + 40} q8 60 0 120" fill="none" stroke="${I}" stroke-width="5" stroke-linecap="round" opacity=".6"/>` +
    `<path d="M${x - r} ${y0} L${x - r} ${y1} A${r} ${ry} 0 0 0 ${x + r} ${y1} L${x + r} ${y0}" fill="none" ${st()}/>` +
    `<ellipse cx="${x}" cy="${y0}" rx="${r}" ry="${ry}" fill="#d9a878" ${st()}/>` +
    `<path d="M${x - r * .35} ${y0} a${r * .35} ${ry * .4} 0 1 1 ${r * .5} ${ry * .15}" fill="none" stroke="#9a6a45" stroke-width="5" stroke-linecap="round"/>`;
};
// 판자 5장: 왼쪽 끝은 L→B, 오른쪽 끝은 F→R를 5등분
const L = [38, 650], B = [770, 290], F = [465, 935], R = [1215, 520], N = 5, TH = 38;
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t].map(Math.round);
let planks = "";
for (let i = 0; i < N; i++) {
  const g = 6, a = lerp(L, B, i / N), b = lerp(L, B, (i + 1) / N), c = lerp(F, R, (i + 1) / N), d = lerp(F, R, i / N);
  const a2 = [a[0] + g, a[1] - 3], b2 = [b[0] - g, b[1] + 3], c2 = [c[0] - g, c[1] + 3], d2 = [d[0] + g, d[1] - 3];
  const dn = p => [p[0], p[1] + TH];
  // 오른쪽 끝면(앞으로 보이는 두께)
  planks += `<path d="M${P([d2, c2, dn(c2), dn(d2)])} Z" fill="#9a6a45" ${st()}/>`;
  if (i === 0) planks += `<path d="M${P([a2, d2, dn(d2), dn(a2)])} Z" fill="#a8744c" ${st()}/>`; // 맨 앞 판자의 긴 옆면
  planks += `<path d="M${P([a2, b2, c2, d2])} Z" fill="#d2a170" ${st()}/>`;
  // 앞쪽 밝은 테두리 + 나뭇결 2줄
  const m = (p, q, t) => lerp(p, q, t);
  planks += `<path d="M${P([m(a2, d2, .04), m(a2, d2, .96)].map(p => [p[0] + 6, p[1] - 10]))}" stroke="#e8c294" stroke-width="10" stroke-linecap="round" fill="none"/>`;
  const s1 = m(m(a2, b2, .45), m(d2, c2, .45), .15), e1 = m(m(a2, b2, .5), m(d2, c2, .5), .45);
  const s2 = m(m(a2, b2, .6), m(d2, c2, .6), .55), e2 = m(m(a2, b2, .55), m(d2, c2, .55), .85);
  planks += `<path d="M${s1.join(" ")} q60 10 ${e1[0] - s1[0]} ${e1[1] - s1[1]} M${s2.join(" ")} q50 8 ${e2[0] - s2[0]} ${e2[1] - s2[1]}" fill="none" stroke="#a8744c" stroke-width="6" stroke-linecap="round"/>`;
}
const rodPath = "M310 45 C440 75 560 165 640 320 L735 490";
module.exports = {
  backPost: T(post(690, 255, 350, 48)),
  leftPost: T(post(125, 525, 830, 52)),
  planks: T(planks),
  shadow: T(`<ellipse cx="900" cy="525" rx="120" ry="45" fill="#a8744c" opacity=".7"/><path d="M640 470 L730 520" stroke="#a8744c" stroke-width="40" stroke-linecap="round" opacity=".7"/>`),
  rodLine: T(`<path d="M322 60 L322 320" stroke="${I}" stroke-width="5" fill="none"/><path d="M640 395 C590 290 470 140 330 60" stroke="${I}" stroke-width="5" fill="none"/>`),
  float: T(`<path d="M292 355 A30 30 0 0 1 352 355 Z" fill="#e45a4f"/><path d="M292 355 A30 30 0 0 0 352 355 Z" fill="#fffaf2"/><circle cx="322" cy="355" r="30" fill="none" ${st(9)}/><circle cx="312" cy="342" r="7" fill="#fff" opacity=".8"/><path d="M322 385 L322 425 q0 22 -14 18 q-8 -3 -6 -12" fill="none" ${st(8)}/>`),
  rod: T(`<path d="${rodPath}" fill="none" stroke="${I}" stroke-width="30" stroke-linecap="round"/><path d="${rodPath}" fill="none" stroke="#e0c27a" stroke-width="15" stroke-linecap="round"/><path d="M700 420 L735 490" stroke="#9a6a45" stroke-width="15" stroke-linecap="round"/>` +
    [[448, 100], [568, 205], [652, 335]].map(([x, y]) => `<path d="M${x - 14} ${y + 8} L${x + 12} ${y - 10}" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`).join("") +
    `<circle cx="628" cy="405" r="32" fill="#a9a9a6" ${st(9)}/><circle cx="628" cy="405" r="15" fill="#d6d6d2" ${st(6)}/><path d="M628 405 L632 455 L645 462" fill="none" stroke="#7a7a76" stroke-width="12" stroke-linecap="round"/><path d="M628 405 L632 455 L645 462" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`),
  bucket: T(`<path d="M793 370 L815 520 Q898 572 982 520 L1003 370 Z" fill="#c48d5c" ${st()}/>` +
    [840, 878, 918, 958].map((x, i) => `<path d="M${x} ${395 + (i === 0 || i === 3 ? -8 : 2)} L${x + (x - 898) * -.1} ${545 - Math.abs(x - 898) * .25}" stroke="${I}" stroke-width="6" opacity=".55"/>`).join("") +
    `<path d="M808 470 Q898 505 988 470" fill="none" stroke="${I}" stroke-width="8"/>` +
    `<ellipse cx="898" cy="370" rx="105" ry="45" fill="#c48d5c" ${st()}/><ellipse cx="898" cy="375" rx="82" ry="30" fill="#7fbcd0"/>` +
    `<path d="M958 338 L958 282 Q972 300 978 318 Q1000 312 1026 320 Q1004 342 975 352 Z" fill="#a7b3ad" ${st(9)}/>` +
    `<ellipse cx="912" cy="372" rx="62" ry="27" transform="rotate(-32 912 372)" fill="#a7b3ad" ${st(9)}/><path d="M872 388 Q905 402 948 372" fill="none" stroke="#c9d2cd" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M900 378 q6 -10 12 0 M918 368 q6 -10 12 0 M936 357 q6 -10 12 0" fill="none" stroke="${I}" stroke-width="4"/>` +
    `<path d="M1000 395 C1030 430 1010 480 960 500" fill="none" ${st(8)}/><rect x="922" y="482" width="70" height="30" rx="12" transform="rotate(-22 957 497)" fill="#c48d5c" ${st(9)}/>`),
  frontPost: T(post(588, 768, 1050, 52)),
  rightPost: T(post(1120, 480, 755, 48)),
};
