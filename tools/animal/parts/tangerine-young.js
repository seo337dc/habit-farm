// 제미나이 귤 어린 나무를 따라 그림. 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·뿌리는 사과 어린 나무(apple-young.js)와 같음. 곧은 줄기 + 짧은 가지 4개 + 하나로 뭉친 둥근 잎 덩어리
const A = require('./apple-young.js');
const I="#5e3b2c";
const blobs=[[760,750,115],[880,645,85],[1035,645,92],[1185,760,115],[1160,690,90],[810,815,100],[1130,805,100],[970,745,110],[970,800,62],[890,820,70],[1050,815,70]];
const circ=(r0=0)=>blobs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+r0}"/>`).join("");
const br=[
  [42,"M966 1222 L964 960 L964 945"],
  [20,"M948 950 L908 880"],[16,"M958 945 L952 885"],[16,"M972 945 L985 880"],[20,"M982 950 L1025 872"],
];
const lines=(add,col)=>br.map(([w,d])=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w+add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
module.exports = {
  open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole,
  // ↓ 나무
  trunk: `${lines(24,I)}${lines(0,"#9a6a43")}<path d="M960 1205 C958 1120 960 1040 962 990" fill="none" stroke="#b07a4c" stroke-width="10" stroke-linecap="round" opacity=".7"/>`,
  roots: A.roots,
  canopyLine: `<g fill="${I}">${circ(7)}</g>`,
  canopy: `<g fill="#55a64f">${circ()}</g>`,
  shade: `<clipPath id="tyc">${circ()}</clipPath><g clip-path="url(#tyc)" fill="#43893f"><ellipse cx="790" cy="925" rx="140" ry="55"/><ellipse cx="1150" cy="915" rx="140" ry="55"/><ellipse cx="975" cy="870" rx="90" ry="25"/><ellipse cx="1300" cy="790" rx="35" ry="120"/><ellipse cx="660" cy="800" rx="20" ry="80"/></g>`,
  hi: `<g fill="#7cc06b"><circle cx="832" cy="633" r="34"/><circle cx="862" cy="640" r="28"/><circle cx="1035" cy="630" r="35"/><circle cx="1106" cy="668" r="35"/></g>`,
  close: A.close,
};
