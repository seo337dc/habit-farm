// 제미나이 귤 아이콘을 따라 그림 → 40x40 열매 모양(FRUITS[2].parts)으로 바꿈
// 원본 좌표(1920 기준)로 적고, 40x40 칸에 맞게 줄임: x' = (x-645)*S + 4, y' = (y-605)*S + 2
const S = .05;
const tx = d => d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${((+x - 645) * S + 4).toFixed(2)} ${((+y - 605) * S + 2).toFixed(2)}`);
const K = .5523;
const ci = (x, y, r) => `M${x - r} ${y} C${x - r} ${y - r * K} ${x - r * K} ${y - r} ${x} ${y - r} C${x + r * K} ${y - r} ${x + r} ${y - r * K} ${x + r} ${y} C${x + r} ${y + r * K} ${x + r * K} ${y + r} ${x} ${y + r} C${x - r * K} ${y + r} ${x - r} ${y + r * K} ${x - r} ${y} Z`;
const body = "M965 790 C1150 790 1285 900 1285 1055 C1285 1210 1150 1325 965 1325 C780 1325 645 1210 645 1055 C645 900 780 790 965 790 Z";
const leaf = "M740 612 C820 595 930 630 960 775 C880 785 800 770 765 710 C745 675 738 640 740 612 Z";
const stem = "M968 852 C968 790 985 730 1025 690";
const parts = [
  { d: tx(leaf), fill: "g" },
  { d: tx("M752 640 C770 720 840 770 945 768 C900 785 800 775 765 710 Z"), fill: "d2", a: .4 },
  { d: tx(leaf), stroke: "o", w: 1.3 },
  { d: tx("M822 668 C880 695 920 730 950 768"), stroke: "o", w: 1 },
  { d: tx(stem), stroke: "o", w: 2.4 },
  { d: tx(stem), stroke: "b", w: 1.1 },
  { d: tx(body), fill: "c" },
  { d: tx("M1200 880 C1240 960 1225 1080 1150 1160 C1070 1240 920 1260 710 1200 C780 1280 880 1310 965 1310 C1140 1310 1270 1200 1270 1055 C1270 980 1245 920 1200 880 Z"), fill: "d", a: .6 },
  { d: tx("M760 975 C735 975 732 940 755 910 C780 880 815 870 832 885 C845 900 830 920 805 940 C785 958 778 975 760 975 Z"), fill: "h" },
  { d: tx(ci(728, 1015, 17)), fill: "h" },
  { d: tx(ci(833, 1110, 10) + ci(1062, 1150, 11) + ci(1122, 902, 7) + ci(1140, 1052, 6)), fill: "d" },
  { d: tx("M910 848 C935 845 955 855 965 860 M1022 848 C1000 845 980 855 965 860 M928 872 C950 862 985 862 1005 872"), stroke: "o", w: .8 },
  { d: tx(body), stroke: "o", w: 1.3 },
];
const colors = { c: "#f6a35c", h: "#fcd3a8", d: "#ef8a45", g: "#7cbf52", d2: "#4f9a45", o: "#5e3b2c", b: "#9a6236" };
const svg = parts.map(p => p.fill ? `<path d="${p.d}" fill="${colors[p.fill]}" opacity="${p.a ?? 1}"/>` : `<path d="${p.d}" fill="none" stroke="${colors[p.stroke]}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
module.exports = { parts, colors, svg };
