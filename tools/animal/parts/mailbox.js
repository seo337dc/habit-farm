// 제미나이 우체통(빨간 둥근 우체통 + 노란 깃발 + 나무 기둥·버팀대 + 편지 + 꽃 상자)을 따라 그림. 좌표 = 1920x1920 기준(원본 2048은 scale로 맞춤)
const I = "#5e3b2c", st = (w = 12) => `stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const daisy = (cx, cy, r) => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = cx + Math.cos(a) * r * .55, y = cy + Math.sin(a) * r * .55;
  s += `<circle cx="${Math.round(x)}" cy="${Math.round(y)}" r="${Math.round(r * .45)}" fill="#fffaf0" ${st(8)}/>`; }
  return s + `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * .55)}" fill="#fffaf0"/><circle cx="${cx}" cy="${cy}" r="${Math.round(r * .22)}" fill="#f2b33d" ${st(6)}/>`; };
module.exports = {
  // 버팀대(기둥 → 상자 밑)
  brace: `<path d="M1040 1010 L1120 945 L1178 925 L1046 1150 Z" fill="#8a5a35" ${st()}/><path d="M1070 1040 L1150 940" fill="none" stroke="#6e4527" stroke-width="8" stroke-linecap="round"/>`,
  // 기둥(앞면 밝게, 오른쪽 면 어둡게) + 나뭇결
  post: `<path d="M910 1000 L1042 985 L1042 1495 L975 1515 L910 1492 Z" fill="#9a6a40" ${st()}/><path d="M975 995 L975 1515 L1042 1495 L1042 985 Z" fill="#7c5030"/>`
    + `<path d="M910 1000 L1042 985 L1042 1495 L975 1515 L910 1492 Z" fill="none" ${st()}/><path d="M975 995 L975 1513" fill="none" ${st(8)}/>`
    + `<path d="M945 1060 Q938 1160 948 1260 M1005 1080 Q1012 1180 1003 1300 M1020 1150 Q1030 1190 1018 1215 M940 1330 Q945 1400 938 1450" fill="none" stroke="#6b4428" stroke-width="7" stroke-linecap="round"/>`,
  grass: `<path d="M908 1488 L870 1490 Q838 1470 832 1440 Q860 1450 872 1465 Q850 1410 845 1368 Q880 1400 893 1440 Q895 1405 908 1385 Z" fill="#86c66e" ${st(9)}/>`,
  // 상자 몸통(옆면) + 윗면 윤기
  body: `<path d="M650 940 L650 720 C650 652 700 612 790 600 L1120 497 C1225 490 1287 560 1287 680 L1287 878 Q1287 895 1268 902 L925 1022 Q880 1030 860 1020 Z" fill="#c8392b" ${st()}/>`
    + `<path d="M820 608 L1110 515 C1170 510 1215 530 1240 570 L930 670 C900 640 860 618 820 608 Z" fill="#e0614b"/>`
    + `<path d="M880 640 L1140 560 M1175 572 L1195 600" fill="none" stroke="#f08a72" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M1150 500 C1230 515 1250 590 1250 680 L1250 892" fill="none" ${st(10)}/>`,
  // 앞문(둥근 테두리 + 문짝)
  door: `<path d="M650 945 L650 720 C650 650 715 615 790 615 C875 615 945 660 945 725 L945 1000 Q943 1018 918 1022 Z" fill="#d4442f" ${st()}/>`
    + `<path d="M688 915 L688 742 C688 680 735 645 790 645 C850 645 888 690 888 742 L888 995 Z" fill="#d84b35" ${st(10)}/>`
    + `<path d="M725 718 Q722 750 760 752 L815 752 Q840 750 840 735" fill="none" stroke="#4d4a4a" stroke-width="20" stroke-linecap="round"/><path d="M725 718 Q722 750 760 752 L815 752 Q840 750 840 735" fill="none" stroke="#7a7676" stroke-width="8" stroke-linecap="round"/>`
    + `<path d="M730 790 L830 805 L825 888 L726 872 Z" fill="#fbf3df" ${st(9)}/><path d="M730 792 L780 845 L830 807" fill="none" ${st(8)}/>`
    + `<circle cx="712" cy="890" r="11" fill="#e8a93a" ${st(6)}/><circle cx="850" cy="932" r="11" fill="#e8a93a" ${st(6)}/><circle cx="927" cy="985" r="11" fill="#e8a93a" ${st(6)}/>`,
  // 삐져나온 편지
  letter: `<path d="M650 1005 L748 935 L860 968 L795 1058 Z" fill="#fbf3df" ${st(9)}/><rect x="755" y="1000" width="34" height="24" rx="4" transform="rotate(16 772 1012)" fill="#e0614b"/>`
    + `<path d="M760 970 L775 945 M780 975 L795 950 M800 980 L815 955 M700 990 Q715 975 712 1000" fill="none" stroke="#a08f80" stroke-width="5" stroke-linecap="round"/>`,
  // 노란 깃발 + 축
  flag: `<path d="M993 488 Q990 466 1008 462 L1090 445 Q1108 442 1108 462 L1108 532 Q1108 548 1092 551 L1024 565 L1024 775 L995 775 Z" fill="#f2b33d" ${st()}/>`
    + `<path d="M1008 480 L1008 760" fill="none" stroke="#f8cf6a" stroke-width="10" stroke-linecap="round"/>`
    + `<circle cx="1005" cy="790" r="40" fill="#f2b33d" ${st()}/><circle cx="1012" cy="790" r="13" fill="#d99528" ${st(7)}/>`,
  // 꽃 상자
  flowers: `<path d="M1080 1310 Q1085 1360 1075 1420 M1135 1360 Q1130 1395 1120 1420 M1055 1385 L1060 1420" fill="none" stroke="#5a9e4a" stroke-width="10" stroke-linecap="round"/>`
    + `<path d="M1050 1325 Q1075 1335 1080 1370 Q1055 1360 1050 1325 Z M1140 1385 Q1165 1375 1172 1395 Q1150 1405 1140 1385 Z M1095 1350 Q1120 1335 1130 1352 Q1110 1368 1095 1350 Z" fill="#7cc36b" ${st(7)}/>`
    + daisy(1105, 1272, 48) + daisy(1052, 1378, 40) + daisy(1170, 1345, 38),
  box: `<path d="M1005 1430 L1120 1398 L1205 1410 L1203 1485 L1085 1532 L1007 1505 Z" fill="#a8743f" ${st(10)}/><path d="M1005 1430 L1085 1448 L1205 1410 M1085 1448 L1085 1532" fill="none" ${st(9)}/>`
    + `<path d="M1030 1465 L1065 1475 M1110 1470 L1170 1450 M1115 1500 L1160 1485" fill="none" stroke="#7c5030" stroke-width="6" stroke-linecap="round"/>`,
};
