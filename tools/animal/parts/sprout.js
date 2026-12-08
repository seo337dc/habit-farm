// 제미나이 새싹(흙 둔덕 + 떡잎 두 장)을 따라 그림. 좌표 = 1920x1920 기준(원본 2048은 scale로 맞춤)
// 둔덕은 씨앗(seed.js)과 같은 그림을 씀
const seed = require('./seed.js');
const I="#5e3b2c", st=(w=14)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const L="#95c05a", D="#77a64b", V="#6f9a45", H="#bcdc86";
module.exports = {
  open: seed.open, side: seed.side, top: seed.top, rim: seed.rim, specks: seed.specks,
  hole: `<path d="M838 935 C830 900 900 890 965 893 C1030 890 1100 900 1095 935 C1092 960 1060 963 1030 958 C1000 955 980 962 965 965 C930 962 890 960 860 958 C845 955 840 945 838 935 Z" fill="#93633c"/>`,
  // ↓ 여기부터 새싹(흔들리는 부분)
  stem: `<path d="M940 812 C952 850 952 905 943 945 L985 945 C978 905 985 850 992 810 Z" fill="${L}" ${st(13)}/><path d="M960 815 C965 860 963 905 955 935 L975 940 C970 900 973 860 978 815 Z" fill="${D}" opacity=".5"/>`,
  leafL: `<path d="M965 782 C955 720 900 668 830 660 C795 657 768 665 765 685 C768 730 800 790 860 815 C890 825 920 822 943 815 C955 808 962 795 965 782 Z" fill="${L}" ${st(13)}/><path d="M775 700 C800 770 860 805 940 803 C900 815 830 805 795 760 C783 740 777 720 775 700 Z" fill="${D}"/><path d="M850 712 C890 728 920 755 942 788" fill="none" stroke="${V}" stroke-width="9" stroke-linecap="round"/><ellipse cx="828" cy="680" rx="20" ry="10" fill="${H}"/>`,
  leafR: `<path d="M965 782 C970 715 1010 660 1070 633 C1105 620 1145 618 1158 632 C1170 650 1160 700 1140 735 C1110 785 1050 812 990 810 C975 805 967 795 965 782 Z" fill="${L}" ${st(13)}/><path d="M1150 650 C1150 700 1120 760 1060 790 C1035 802 1010 806 990 808 C1060 815 1130 770 1150 700 Z" fill="${D}"/><path d="M1075 686 C1030 715 1005 742 990 775" fill="none" stroke="${V}" stroke-width="9" stroke-linecap="round"/><ellipse cx="1043" cy="672" rx="20" ry="10" transform="rotate(-30 1043 672)" fill="${H}"/>`,
  roots: `<g fill="none" ${st(13)}><path d="M878 945 C905 930 940 930 960 950 C970 958 975 965 980 975"/><path d="M978 965 C1000 935 1035 935 1058 946"/></g>`,
  close: seed.close,
};
