// 제미나이 복숭아 어린 나무를 따라 그림(사과 어린 나무와 같이 씀). 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·구멍·뿌리는 사과 어린 나무(apple-young.js)와 같음 → 씨앗·새싹과 이어짐
const A = require('./apple-young.js');
const I="#5e3b2c";
const blobs=[
  // 왼쪽 작은 덩어리
  [640,782,70],[712,752,34],[748,842,60],[665,868,58],[592,858,48],
  // 가운데 큰 구름
  [778,680,84],[886,642,90],[1070,642,88],[1185,655,56],[1238,676,30],[835,730,70],[985,725,50],[1085,722,64],[975,690,62],
  // 오른쪽 아래 덩어리
  [1290,760,68],[1205,830,62],[1305,852,68],[1245,868,46],
];
const circ=(r0=0,f="")=>blobs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+r0}" ${f}/>`).join("");
const br=[ // [굵기, 점들]
  [42,"M966 1222 L964 980 L960 800"],
  [20,"M960 805 L942 768"],[20,"M966 805 L1000 762"],
  [24,"M954 965 L855 858 L812 842"],[20,"M855 858 L842 800"],
  [24,"M974 965 L1080 858 L1130 838"],[20,"M1080 858 L1092 795"],
];
const lines=(add,col)=>br.map(([w,d])=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w+add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
module.exports = {
  open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole,
  // ↓ 나무
  trunk: `${lines(24,I)}${lines(0,"#9a6a43")}<path d="M958 1205 C955 1150 958 1100 960 1060" fill="none" stroke="#7a4f30" stroke-width="6" stroke-linecap="round"/>`,
  roots: A.roots,
  canopyLine: `<g fill="${I}">${circ(7)}</g>`,
  canopy: `<g fill="#62a352">${circ()}</g>`,
  shade: `<clipPath id="pyc">${circ()}</clipPath><g clip-path="url(#pyc)" fill="#4d8d43"><ellipse cx="670" cy="925" rx="120" ry="40"/><ellipse cx="850" cy="800" rx="110" ry="35"/><ellipse cx="1080" cy="790" rx="110" ry="30"/><ellipse cx="1290" cy="915" rx="120" ry="40"/><path d="M965 640 L978 705 L992 650 Z"/></g>`,
  hi: `<g fill="#8cc46a"><ellipse cx="762" cy="632" rx="24" ry="17"/><ellipse cx="798" cy="634" rx="14" ry="11"/><ellipse cx="1070" cy="596" rx="28" ry="17"/><ellipse cx="1172" cy="640" rx="20" ry="14"/><ellipse cx="1203" cy="666" rx="9" ry="8"/><ellipse cx="622" cy="752" rx="16" ry="13"/><ellipse cx="604" cy="787" rx="8" ry="7"/></g>`,
  close: A.close,
};
