// 제미나이 귤 수확 나무를 따라 그림(귤 어린 나무와 같은 줄기, 더 넓고 울퉁불퉁한 잎 덩어리 + 귤 11개). 수확 후("2-h")는 oranges*를 빼고 씀. 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·뿌리는 사과 어린 나무(apple-young.js)와 같음. 곧은 줄기 + 짧은 가지 4개 + 하나로 뭉친 둥근 잎 덩어리
const A = require('./apple-young.js');
const I="#5e3b2c";
const blobs=[[745,762,128],[880,642,88],[1040,632,92],[1198,770,120],[1160,690,90],[810,815,100],[1130,805,100],[970,745,110],[970,800,62],[890,820,70],[1050,815,70]];
const bumps=[[640,690,34],[700,640,36],[775,600,36],[930,575,34],[985,580,30],[1110,590,34],[1180,615,36],[1240,660,34],[1290,715,32],[625,820,32],[1300,820,32],[680,870,32],[1250,870,34],[790,885,34],[880,880,32],[1060,880,32],[1150,885,34]];
blobs.push(...bumps.map(([x,y,r])=>[x+(970-x)*.06,y+(760-y)*.06,r*.7]));
const circ=(r0=0)=>blobs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+r0}"/>`).join("");
const br=[
  [42,"M966 1222 L964 960 L964 945"],
  [20,"M948 950 L908 880"],[16,"M958 945 L952 885"],[16,"M972 945 L985 880"],[20,"M982 950 L1025 872"],
];
const lines=(add,col)=>br.map(([w,d])=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w+add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const orange=(x,y,lv)=>`<g transform="translate(${x} ${y})"><circle r="42" fill="${lv?"#f4a259":"#ee7a4c"}" stroke="${I}" stroke-width="6"/>`
  +`<path d="M-36 12 C-25 35 25 40 38 10 C30 30 -20 34 -36 12 Z" fill="#e8823a" opacity=".7"/><ellipse cx="-14" cy="-14" rx="12" ry="8" fill="#fbd09a"/>`
  +`<g fill="#e07a36"><circle cx="10" cy="4" r="2.5"/><circle cx="20" cy="16" r="2.5"/><circle cx="-6" cy="20" r="2.5"/></g>`
  +(lv?`<path d="M0 -40 L2 -56" stroke="${I}" stroke-width="6" stroke-linecap="round"/><path d="M2 -44 C10 -62 34 -62 40 -56 C30 -44 14 -40 2 -44 Z" fill="#6aab45" stroke="${I}" stroke-width="4" stroke-linejoin="round"/>`:"")+`</g>`;
module.exports = {
  open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole,
  // ↓ 나무
  trunk: `${lines(24,I)}${lines(0,"#9a6a43")}<path d="M960 1205 C958 1120 960 1040 962 990" fill="none" stroke="#b07a4c" stroke-width="10" stroke-linecap="round" opacity=".7"/>`,
  roots: A.roots,
  canopyLine: `<g fill="${I}">${circ(7)}</g>`,
  canopy: `<g fill="#55a64f">${circ()}</g>`,
  shade: `<clipPath id="thc">${circ()}</clipPath><g clip-path="url(#thc)" fill="#43893f"><ellipse cx="790" cy="925" rx="140" ry="55"/><ellipse cx="1150" cy="915" rx="140" ry="55"/><ellipse cx="975" cy="870" rx="90" ry="25"/><ellipse cx="1300" cy="790" rx="35" ry="120"/><ellipse cx="660" cy="800" rx="20" ry="80"/></g>`,
  hi: `<g fill="#7cc06b"><circle cx="755" cy="655" r="30"/><circle cx="830" cy="625" r="24"/><circle cx="870" cy="612" r="24"/><circle cx="915" cy="610" r="24"/><circle cx="965" cy="605" r="24"/><circle cx="1020" cy="610" r="26"/><circle cx="1100" cy="642" r="22"/></g>`,
  orangesBehind: [[715,890],[843,920],[1090,910],[1220,890]].map(([x,y])=>orange(x,y,0)).join(""),
  oranges: [[705,735],[862,655],[1088,662],[1218,728],[805,818],[935,800],[1122,815]].map(([x,y])=>orange(x,y,1)).join(""),
  close: A.close,
};
