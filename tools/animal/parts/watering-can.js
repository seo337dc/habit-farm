// 제미나이 물뿌리개(docs/references/watering-can-gemini.png)를 따라 그림. 좌표 = 1920 기준(원본 2048을 1920으로 줄인 좌표)
// 정원에서 나무를 눌러 물 줄 때 나타나는 물뿌리개(index.html CAN_SVG). 주둥이는 왼쪽, 기울이는 건 코드에서.
const O = "#5e3b2c", B = "#5b9bd8", BL = "#8cbfe9", BD = "#3f78c0", BI = "#2f62a8";
const st = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HANDLE = "M842 785 C845 610 990 522 1150 522 C1320 522 1425 650 1440 870";
const BACK = "M1306 890 C1345 850 1400 830 1440 862 C1492 912 1475 1015 1425 1080 C1385 1130 1345 1175 1330 1250";
const parts = {
  // 위 손잡이(몸통 뒤)
  handle: st(HANDLE, 82, O) + st(HANDLE, 56, B) + st("M870 700 C920 590 1030 548 1150 545", 12, BL) + st("M1300 600 C1380 660 1420 760 1425 850", 12, BD),
  // 뒤 손잡이
  back: st(BACK, 76, O) + st(BACK, 50, B) + st("M1330 870 C1370 845 1405 840 1430 855", 10, BL),
  // 주둥이 관 + 샤워 꼭지
  spout: `<path d="M585 872 L808 1086 C832 1150 826 1238 772 1266 L540 935 Z" fill="${B}" stroke="${O}" stroke-width="13" stroke-linejoin="round"/>` +
    `<path d="M560 925 L770 1240 C790 1232 800 1210 800 1180 L590 905 Z" fill="${BD}" opacity=".45"/>` + st("M625 920 L760 1065", 10, BL) +
    `<path d="M548 712 C585 735 602 800 598 848 C590 880 565 900 520 908 L470 880 Z" fill="${B}" stroke="${O}" stroke-width="13" stroke-linejoin="round"/>` +
    `<ellipse cx="482" cy="808" rx="128" ry="66" transform="rotate(-50 482 808)" fill="${BL}" stroke="${O}" stroke-width="13"/>` +
    `<g fill="${O}">${[[455, 760], [500, 742], [535, 720], [428, 800], [470, 790], [510, 770], [545, 755], [440, 840], [482, 828], [520, 808], [420, 880], [462, 868]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join("")}</g>`,
  // 몸통(아래로 넓어지는 통) + 바닥 띠
  body: `<path d="M800 835 L1300 835 L1338 1290 L765 1290 Z" fill="${B}" stroke="${O}" stroke-width="13" stroke-linejoin="round"/>` +
    `<path d="M1210 870 C1250 950 1260 1150 1250 1285 L1336 1285 L1300 840 Z" fill="${BD}" opacity=".45"/>` +
    `<path d="M760 1290 C745 1320 750 1360 790 1378 C880 1410 1220 1415 1320 1378 C1360 1360 1362 1320 1345 1290 Z" fill="${B}" stroke="${O}" stroke-width="13" stroke-linejoin="round"/>` +
    st("M790 1330 C870 1355 900 1360 950 1362", 9, BI) + st("M980 1370 C1100 1372 1250 1365 1320 1335", 9, BI) +
    st("M818 1110 C835 1160 832 1220 812 1255", 9, BI) +
    `<ellipse cx="858" cy="955" rx="17" ry="55" fill="#a6cdf0"/><circle cx="855" cy="1040" r="13" fill="#a6cdf0"/>` +
    // 잎 무늬
    `<path d="M1000 1215 C975 1150 1010 1075 1150 1045 C1160 1120 1140 1190 1080 1205 C1050 1213 1025 1215 1000 1215 Z" fill="#fff" stroke="#a8dada" stroke-width="13" stroke-linejoin="round"/>` +
    st("M995 1238 C1020 1180 1050 1130 1090 1095", 11, "#a8dada"),
  // 위 테두리 + 물 넣는 구멍 + 반쯤 덮은 뚜껑
  rim: `<ellipse cx="1052" cy="800" rx="258" ry="62" fill="${B}" stroke="${O}" stroke-width="13"/>` +
    `<ellipse cx="1078" cy="790" rx="210" ry="36" fill="${BI}" stroke="${O}" stroke-width="10"/>` +
    `<path d="M832 800 C860 760 930 725 1010 712 L1030 722 L1100 825 C1000 828 900 818 832 800 Z" fill="#69a8de" stroke="${O}" stroke-width="12" stroke-linejoin="round"/>` +
    st("M880 830 C920 845 960 850 1010 850", 10, BL),
  // 손잡이 왼쪽 끝(테두리 위에 걸침)
  grip: `<path d="M815 790 C812 770 830 755 850 758 C870 762 875 790 860 805 C845 815 820 808 815 790 Z" fill="${B}" stroke="${O}" stroke-width="12"/>`,
};
const order = ["handle", "back", "spout", "body", "rim", "grip"];
const VB = [360, 470, 1140, 980]; // x, y, 폭, 높이
const svg = order.map(k => parts[k]).join("");
module.exports = { parts, order, svg, VB };
