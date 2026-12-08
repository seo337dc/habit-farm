// 제미나이 복숭아 수확 나무를 따라 그림. 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·뿌리는 사과 어린 나무(apple-young.js)와 같음. 줄기는 복숭아 어린 나무와 같은 모양, 넓은 둥근 지붕 같은 잎 덩어리 + 복숭아 10개
// 수확 후("1-h")는 peaches* 를 빼고 씀
const A = require('./apple-young.js');
const I="#5e3b2c";
const blobs=[
  [800,625,85],[930,605,80],[1080,595,85],[1180,645,70],[700,705,80],[1260,725,90],[900,720,110],[1080,720,110],[620,775,70],[1330,785,60],
  [580,855,85],[600,960,75],[730,890,90],
  [1200,855,85],[1340,895,85],[1320,980,65],[1150,830,70],
];
const back=[[880,875,60],[1060,875,60]];
const circ=(list,r0=0)=>list.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+r0}"/>`).join("");
const br=[
  [42,"M966 1222 L964 980 L962 815"],
  [20,"M962 818 L945 800"],[20,"M966 818 L1000 798"],
  [24,"M954 965 L862 872 L850 840"],[24,"M974 965 L1072 872 L1080 838"],
];
const lines=(add,col)=>br.map(([w,d])=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w+add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const pch=([x,y,lv=1])=>`<g transform="translate(${x} ${y})">`
  +`<path d="M0 -34 C25 -42 43 -20 40 4 C38 28 18 40 0 44 C-18 40 -38 28 -40 4 C-43 -20 -25 -42 0 -34 Z" fill="#f4a2a4" stroke="#b85a62" stroke-width="5" stroke-linejoin="round"/>`
  +`<path d="M14 -6 C20 14 10 32 0 40 C-14 34 -30 20 -32 2 C-20 14 0 16 14 -6 Z" fill="#ec8a90" opacity=".6"/>`
  +`<path d="M4 -30 C-10 -5 -6 24 3 40" fill="none" stroke="#d9707a" stroke-width="4" stroke-linecap="round"/>`
  +`<ellipse cx="-20" cy="-12" rx="8" ry="11" fill="#fcd2d0"/>`
  +(lv?`<path d="M0 -36 L4 -52" stroke="${I}" stroke-width="5" stroke-linecap="round"/><path d="M-2 -40 C-14 -62 -38 -64 -46 -56 C-34 -42 -16 -38 -2 -40 Z" fill="#6aab45" stroke="#2f6e33" stroke-width="4" stroke-linejoin="round"/><path d="M4 -40 C16 -62 40 -64 48 -56 C36 -42 18 -38 4 -40 Z" fill="#6aab45" stroke="#2f6e33" stroke-width="4" stroke-linejoin="round"/>`:"")
  +`</g>`;
const behind=[[778,962,0],[1170,948,0]];
const front=[[868,733],[1078,718],[740,808],[1228,818],[625,903],[1333,925],[595,1065],[1308,1045]];
module.exports = {
  open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole,
  // ↓ 나무
  back: `<g fill="${I}">${circ(back,7)}</g><g fill="#4d8d43">${circ(back)}</g>`,
  trunk: `${lines(24,I)}${lines(0,"#9a6a43")}<path d="M958 1205 C955 1150 958 1100 960 1060" fill="none" stroke="#7a4f30" stroke-width="6" stroke-linecap="round"/>`,
  roots: A.roots,
  peachesBehind: behind.map(pch).join(""),
  canopyLine: `<g fill="${I}">${circ(blobs,7)}</g>`,
  canopy: `<g fill="#62a352">${circ(blobs)}</g>`,
  shade: `<clipPath id="phc">${circ(blobs)}</clipPath><g clip-path="url(#phc)" fill="#4d8d43"><ellipse cx="610" cy="1045" rx="130" ry="40"/><ellipse cx="770" cy="985" rx="120" ry="40"/><ellipse cx="960" cy="835" rx="150" ry="35"/><ellipse cx="1170" cy="945" rx="120" ry="40"/><ellipse cx="1330" cy="1055" rx="130" ry="40"/><path d="M955 715 Q990 700 1020 690 Q995 720 975 730 Z"/></g>`,
  hi: `<g fill="#8cc46a"><ellipse cx="836" cy="572" rx="26" ry="15"/><ellipse cx="860" cy="600" rx="24" ry="14"/><ellipse cx="895" cy="604" rx="24" ry="14"/><ellipse cx="932" cy="572" rx="26" ry="15"/><ellipse cx="972" cy="586" rx="24" ry="14"/><ellipse cx="930" cy="642" rx="24" ry="14"/><ellipse cx="1105" cy="592" rx="26" ry="15"/><ellipse cx="1135" cy="594" rx="22" ry="13"/><ellipse cx="725" cy="653" rx="24" ry="14"/><ellipse cx="634" cy="722" rx="18" ry="12"/><ellipse cx="575" cy="802" rx="14" ry="10"/><ellipse cx="1215" cy="670" rx="24" ry="14"/><ellipse cx="1265" cy="698" rx="24" ry="14"/><ellipse cx="1225" cy="690" rx="18" ry="11"/></g>`,
  peaches: front.map(pch).join(""),
  close: A.close,
};
