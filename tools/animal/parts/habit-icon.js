// 제미나이 "습관" 아이콘(체크리스트 클립보드, docs/references/habit-icon-gemini.png)을 따라 그림. 좌표 = 1920 기준
// 농장 화면 "나의 습관" 버튼과 "키우는 습관" 칸 아이콘(index.html HABIT_ICON_SVG)
const O = "#5e3b2c";
const ln = (d, w = 11, c = O) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const group = dy => `<rect x="767" y="${850 + dy}" width="126" height="129" rx="20" fill="#fbf3e0" stroke="${O}" stroke-width="11"/>` +
  ln(`M800 ${905 + dy} L830 ${937 + dy} L905 ${850 + dy}`, 40) + ln(`M800 ${905 + dy} L830 ${937 + dy} L905 ${850 + dy}`, 20, "#8cc96d") +
  ln(`M952 ${873 + dy} L1162 ${873 + dy} M952 ${915 + dy} L1030 ${915 + dy} M1058 ${915 + dy} L1162 ${915 + dy} M952 ${957 + dy} L1083 ${957 + dy}`, 11);
const leafL = (d) => `<path d="${d}" fill="#8cc96d" stroke="${O}" stroke-width="9" stroke-linejoin="round"/>`;
const svg =
  // 판(청록) + 오른쪽·아래 그림자
  `<rect x="645" y="622" width="642" height="784" rx="62" fill="#93cdc1" stroke="${O}" stroke-width="12"/>` +
  `<path d="M1240 650 C1268 665 1272 690 1272 720 L1272 1330 C1272 1370 1250 1390 1210 1392 L700 1392 C680 1392 668 1385 662 1375 L1210 1375 C1240 1375 1255 1360 1255 1330 L1255 700 Z" fill="#6fb2a8"/>` +
  `<path d="M665 700 C665 670 680 650 700 645" fill="none" stroke="#c8ece4" stroke-width="10" stroke-linecap="round"/>` +
  // 종이
  `<rect x="703" y="678" width="527" height="672" fill="#fbf3e0" stroke="${O}" stroke-width="11"/>` +
  `<rect x="815" y="712" width="320" height="18" rx="9" fill="#e3d6bf"/>` +
  // 집게
  `<path d="M835 600 L890 600 C900 600 900 590 902 580 C912 545 935 525 965 525 C995 525 1018 545 1028 580 C1030 590 1030 600 1040 600 L1095 600 C1112 600 1122 612 1122 628 L1122 690 C1122 706 1112 715 1095 715 L835 715 C818 715 808 706 808 690 L808 628 C808 612 818 600 835 600 Z" fill="#e6b872" stroke="${O}" stroke-width="12" stroke-linejoin="round"/>` +
  `<path d="M822 690 L1110 690 L1110 700 C1108 705 1100 708 1095 708 L835 708 C826 708 820 702 822 690 Z" fill="#d0995a"/>` +
  `<path d="M925 560 C935 545 950 538 965 538" fill="none" stroke="#f6dca8" stroke-width="10" stroke-linecap="round"/>` +
  `<circle cx="965" cy="590" r="23" fill="#fff" stroke="${O}" stroke-width="11"/>` +
  // 체크 두 줄
  group(0) + group(214) +
  // 새싹(오른쪽 위)과 잎(오른쪽 아래)
  ln("M1131 836 L1131 790", 9) +
  leafL("M1131 805 C1100 805 1082 785 1082 762 C1110 760 1128 778 1131 805 Z") +
  leafL("M1131 800 C1131 768 1150 748 1188 744 C1192 780 1168 800 1131 800 Z") +
  ln("M1105 776 L1128 800 M1160 770 L1135 797", 5) +
  leafL("M1137 1300 C1110 1300 1086 1282 1084 1255 C1115 1253 1135 1272 1137 1300 Z") +
  leafL("M1137 1300 C1137 1272 1160 1250 1190 1248 C1190 1280 1168 1300 1137 1300 Z");
const VB = [620, 500, 690, 930];
module.exports = { svg, VB };
