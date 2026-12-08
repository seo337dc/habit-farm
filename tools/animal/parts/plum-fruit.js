// 제미나이 자두 아이콘을 따라 그림 → 40x40 열매 모양(FRUITS[3].parts)으로 바꿈
// 원본 좌표(1920 기준)로 적고, 40x40 칸에 맞게 줄임: x' = (x-642)*S + 7.8, y' = (y-500)*S + 2
const S = .0386;
const tx = d => d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${((+x - 642) * S + 7.8).toFixed(2)} ${((+y - 500) * S + 2).toFixed(2)}`);
const K = .5523;
const el = (x, y, rx, ry) => `M${x - rx} ${y} C${x - rx} ${y - ry * K} ${x - rx * K} ${y - ry} ${x} ${y - ry} C${x + rx * K} ${y - ry} ${x + rx} ${y - ry * K} ${x + rx} ${y} C${x + rx} ${y + ry * K} ${x + rx * K} ${y + ry} ${x} ${y + ry} C${x - rx * K} ${y + ry} ${x - rx} ${y + ry * K} ${x - rx} ${y} Z`;
const body = "M965 718 C1150 700 1290 900 1288 1080 C1285 1290 1160 1420 1030 1418 C1018 1418 1005 1416 1000 1415 C980 1428 950 1432 925 1432 C760 1430 642 1280 642 1060 C642 880 780 720 965 718 Z";
const leaf = "M990 645 C1030 545 1130 490 1270 528 C1230 630 1140 690 1000 668 Z";
const stem = "M962 765 C958 680 935 620 900 580";
const parts = [
  { d: tx(leaf), fill: "g" },
  { d: tx("M1000 660 C1080 640 1180 610 1258 545 C1225 630 1140 690 1000 668 Z"), fill: "d2", a: .4 },
  { d: tx(leaf), stroke: "o", w: 1.3 },
  { d: tx("M1000 645 C1060 600 1120 575 1170 560"), stroke: "o", w: 1 },
  { d: tx(stem), stroke: "o", w: 2.4 },
  { d: tx(stem), stroke: "b", w: 1.1 },
  { d: tx(body), fill: "c" },
  { d: tx("M1120 760 C1230 840 1290 1000 1270 1150 C1250 1300 1150 1410 1030 1418 C1120 1360 1160 1260 1150 1150 C1200 1060 1210 900 1120 760 Z"), fill: "d", a: .7 },
  { d: tx("M680 1200 C760 1310 880 1350 990 1330 C960 1390 940 1420 925 1430 C800 1430 710 1330 680 1200 Z"), fill: "d", a: .7 },
  { d: tx("M770 975 C740 975 730 940 740 900 C755 850 800 820 825 828 C845 840 838 870 820 890 C795 920 790 975 770 975 Z"), fill: "h" },
  { d: tx(el(733, 1035, 18, 28)), fill: "h" },
  { d: tx("M905 752 C930 772 970 778 1000 775 C1015 770 1030 762 1035 758"), stroke: "o", w: .9 },
  { d: tx("M1015 775 C1080 805 1110 870 1118 945"), stroke: "o", w: 1 },
  { d: tx("M1135 1110 C1140 1250 1080 1360 1000 1415"), stroke: "o", w: 1 },
  { d: tx(body), stroke: "o", w: 1.3 },
];
const colors = { c: "#7d3a76", h: "#ecdcdc", d: "#652d63", g: "#7cb655", d2: "#4f9a45", o: "#5e3b2c", b: "#9a6236" };
const svg = parts.map(p => p.fill ? `<path d="${p.d}" fill="${colors[p.fill]}" opacity="${p.a ?? 1}"/>` : `<path d="${p.d}" fill="none" stroke="${colors[p.stroke]}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
module.exports = { parts, colors, svg };
