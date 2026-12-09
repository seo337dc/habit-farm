// 제미나이 빈 밭(울퉁불퉁한 흙 마름모 + 비스듬한 고랑)을 따라 그림. 좌표 = 1920x1920 기준(원본 2048은 scale로 맞춤)
// 마름모 꼭짓점(윗면): L 왼쪽, T 위, R 오른쪽, B 아래. 옆면 두께 D. 고랑은 L→T 방향(왼쪽 아래 → 오른쪽 위)으로 6줄.
const I = "#5e3b2c", TOP = "#8a5c3a", SIDE = "#74482b", DARK = "#76492b", LIGHT = "#a26c42";
const L = [140, 975], T = [965, 497], R = [1788, 975], B = [965, 1405], D = 58;
let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const f = n => Math.round(n);
// 변 a→b를 물결치게(바깥쪽으로 볼록한 작은 둔덕이 이어짐)
function wavy(a, b, n, amp, out) {
  const pts = []; const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), nx = dy / len * out, ny = -dx / len * out;
  for (let i = 1; i <= n; i++) { const t = (i - .5) / n, w = amp * (.6 + rnd() * .6);
    pts.push(`Q${f(a[0] + dx * t + nx * w)} ${f(a[1] + dy * t + ny * w)} ${f(a[0] + dx * i / n)} ${f(a[1] + dy * i / n)}`); }
  return pts.join(" ");
}
const down = p => [p[0], p[1] + D];
// 위·옆면 테두리 모양 (위 두 변은 바깥(위)쪽으로 볼록, 아래 두 변은 아래쪽으로)
seed = 3; const eTL = wavy(L, T, 5, 34, 1), eTR = wavy(T, R, 5, 34, 1);
seed = 9; const eRB = wavy(down(R), down(B), 6, 20, 1), eBL = wavy(down(B), down(L), 6, 20, 1);
seed = 9; const tRB = wavy(R, B, 6, 20, 1), tBL = wavy(B, L, 6, 20, 1);
const outline = `M${L} ${eTL} ${eTR} L${down(R)} ${eRB} ${eBL} Z`;
const top = `M${L} ${eTL} ${eTR} ${tRB} ${tBL} Z`;
// 고랑: u = L→T 방향, v = L→B 방향 (0~1)
const P = (u, v) => [L[0] + (T[0] - L[0]) * u + (B[0] - L[0]) * v, L[1] + (T[1] - L[1]) * u + (B[1] - L[1]) * v];
let bands = "", lines = "", lights = "";
seed = 21;
for (let r = 0; r < 6; r++) {
  const v = .13 + r * .148; let u = .05 + rnd() * .06;
  while (u < .9) { const len = .3 + rnd() * .3, u2 = Math.min(.95, u + len);
    const wv = .025 + rnd() * .02, cub = (dv, w0 = 0, w1 = 0) => { const a = P(u + w0, v + dv), c1 = P(u + (u2 - u) * .33, v + dv + wv), c2 = P(u + (u2 - u) * .66, v + dv - wv), b = P(u2 - w1, v + dv);
      return `M${f(a[0])} ${f(a[1])} C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(b[0])} ${f(b[1])}`; };
    bands += `<path d="${cub(0)}" fill="none" stroke="${DARK}" stroke-width="50" stroke-linecap="round"/>`;
    lines += `<path d="${cub(.018, .04, .03)}" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/>`;
    lights += `<path d="${cub(-.05, (u2 - u) * .3, (u2 - u) * .2)}" fill="none" stroke="${LIGHT}" stroke-width="22" stroke-linecap="round" opacity=".75"/>`;
    u = u2 + .04 + rnd() * .05; }
}
// 흙 알갱이 점
let dots = ""; seed = 77;
for (let i = 0; i < 26; i++) { const p = P(.06 + rnd() * .88, .06 + rnd() * .88); dots += `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="${f(8 + rnd() * 8)}" ry="5" fill="${rnd() < .5 ? DARK : LIGHT}"/>`; }
const S = 2048 / 1920;
module.exports = {
  field: `<g transform="scale(${S})"><path d="${outline}" fill="${SIDE}"/><path d="${top}" fill="${TOP}"/><clipPath id="efc"><path d="${top}"/></clipPath><g clip-path="url(#efc)">${lights}${bands}${lines}${dots}</g><path d="${outline}" fill="none" stroke="${I}" stroke-width="12" stroke-linejoin="round"/></g>`,
};
module.exports.CORNERS = { L, T, R, B, S };
module.exports.inner = module.exports.field.replace(/^<g transform="scale\([^)]*\)">/, "").replace(/<\/g>$/, "");
