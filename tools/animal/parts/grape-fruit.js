// 제미나이 포도 아이콘을 따라 그림 → 40x40 열매 모양(FRUITS[4].parts)으로 바꿈
// 원본 좌표(1920 기준)로 적고, 40x40 칸에 맞게 줄임: x' = (x-660)*S + 8.2, y' = (y-500)*S + 2
const S = .0387;
const tx = d => d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${((+x - 660) * S + 8.2).toFixed(2)} ${((+y - 500) * S + 2).toFixed(2)}`);
const K = .5523;
const el = (x, y, rx, ry) => `M${x - rx} ${y} C${x - rx} ${y - ry * K} ${x - rx * K} ${y - ry} ${x} ${y - ry} C${x + rx * K} ${y - ry} ${x + rx} ${y - ry * K} ${x + rx} ${y} C${x + rx} ${y + ry * K} ${x + rx * K} ${y + ry} ${x} ${y + ry} C${x - rx * K} ${y + ry} ${x - rx} ${y + ry * K} ${x - rx} ${y} Z`;
// 알: [x, y, r, 뒤쪽(어두움)?]. 뒤 알부터 그리고 앞 알을 위에
const berries = [
  [1114, 808, 72, 1], [1181, 947, 72, 1], [1109, 1097, 72, 1], [1037, 1224, 72, 1], [959, 1345, 72, 1],
  [826, 824, 67, 1], [742, 947, 72, 0], [814, 1097, 72, 0], [887, 1236, 72, 0],
  [970, 819, 75, 0], [881, 963, 78, 0], [1042, 963, 78, 0], [959, 1108, 78, 0],
];
const leafPts = [[820, 528], [848, 541], [859, 569], [887, 556], [894, 602], [889, 645], [931, 656], [955, 700], [944, 719], [960, 741], [920, 776], [887, 815], [842, 838], [826, 815], [792, 804], [764, 810], [692, 804], [662, 780], [676, 747], [698, 708], [674, 674], [703, 656], [679, 613], [687, 589], [731, 578], [742, 556], [787, 550], [803, 528]];
const leaf = "M" + leafPts.map(p => p.join(" ")).join(" L") + " Z";
const stem = "M960 760 C975 690 1010 600 1055 525";
const tendril = "M1030 585 C1060 640 1120 660 1135 625 C1150 590 1105 585 1100 615 C1100 650 1160 690 1215 678";
const parts = [
  { d: tx(stem), stroke: "o", w: 1.7 },
  { d: tx(stem), stroke: "b", w: 1 },
  { d: tx("M925 690 C950 670 990 650 1015 620"), stroke: "o", w: 1.2 },
  { d: tx("M925 690 C950 670 990 650 1015 620"), stroke: "b", w: .55 },
  { d: tx(el(1056, 524, 22, 14)), fill: "b" },
  { d: tx(tendril), stroke: "o", w: .5 },
];
for (const [x, y, r0, back] of berries) { const r = r0 + 9;
  parts.push({ d: tx(el(x, y, r, r)), fill: back ? "e" : "c" });
  parts.push({ d: tx(`M${x + r * .95} ${y - r * .3} C${x + r * .9} ${y + r * .6} ${x + r * .2} ${y + r * 1.05} ${x - r * .6} ${y + r * .8} C${x - r * .1} ${y + r * .75} ${x + r * .6} ${y + r * .35} ${x + r * .95} ${y - r * .3} Z`), fill: "d", a: .55 });
  parts.push({ d: tx(el(x, y, r, r)), stroke: "o", w: .6 });
  if (!back) parts.push({ d: tx(el(x - r * .4, y - r * .45, r * .22, r * .14)), fill: "h", a: .8 });
}
parts.push(
  { d: tx(leaf), fill: "g" },
  { d: tx("M944 719 L960 741 L920 776 L887 815 L842 838 L826 815 L792 804 L764 810 L692 804 C760 770 860 740 944 719 Z"), fill: "d2", a: .35 },
  { d: tx(leaf), stroke: "o", w: .6 },
  { d: tx("M935 705 L808 552 M880 645 L860 580 M880 645 L930 650 M935 705 L700 790 M800 755 L760 690 M800 755 L835 815"), stroke: "d2", w: .35 },
);
const colors = { c: "#7d48b0", e: "#62328f", h: "#d9c4f2", d: "#4e2577", g: "#7cb655", d2: "#4f9a45", o: "#5e3b2c", b: "#9a6236" };
const svg = parts.map(p => p.fill ? `<path d="${p.d}" fill="${colors[p.fill]}" opacity="${p.a ?? 1}"/>` : `<path d="${p.d}" fill="none" stroke="${colors[p.stroke]}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
module.exports = { parts, colors, svg };
