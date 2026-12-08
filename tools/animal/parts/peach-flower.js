// 제미나이 복숭아 꽃봉오리를 따라 그림. 좌표 = 1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·뿌리는 사과 어린 나무(apple-young.js)와 같음. 줄기는 복숭아 어린 나무와 같은 모양, 잎 덩어리가 조금 더 크고 꽃·꽃망울·잎이 붙음
const A = require('./apple-young.js');
const I="#5e3b2c";
const blobs=[
  [600,790,75],[690,770,40],[740,860,65],[640,915,65],[560,880,58],
  [750,665,82],[880,630,85],[1060,640,90],[1175,650,72],[1250,690,45],[820,740,75],[975,700,55],[1080,735,72],[1200,740,60],
  [1330,770,70],[1210,860,70],[1340,890,85],[1270,920,55],
];
const circ=(r0=0)=>blobs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+r0}"/>`).join("");
const br=[
  [42,"M966 1222 L964 980 L962 810"],
  [20,"M962 812 L942 785"],[20,"M966 812 L1002 778"],
  [24,"M954 965 L832 865 L805 875"],[20,"M832 865 L826 818"],
  [24,"M974 965 L1100 860 L1135 850"],[20,"M1100 860 L1100 812"],
];
const lines=(add,col)=>br.map(([w,d])=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w+add}" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const leaves=[[712,648,-40],[733,690,60],[778,707,100],[815,598,-60],[916,600,20],[853,740,-20],[870,768,80],[1128,630,10],[1235,680,-40],[1100,740,30],[1093,762,100],[1330,766,40],[1352,740,-20],[1165,850,-10],[1378,878,10],[1325,925,100],[560,790,-20],[650,780,20],[537,915,-30],[572,930,90],[765,855,0]];
const leaf=([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-24 0 Q0 -16 24 0 Q0 16 -24 0 Z" fill="#4f9a45" stroke="#2f6e33" stroke-width="4" stroke-linejoin="round"/><path d="M-18 0 L18 0" stroke="#2f6e33" stroke-width="3"/></g>`;
const flowers=[[868,572,1],[868,632,0],[762,660,1],[895,732,0],[1095,582,1],[1180,632,0],[1180,697,1],[1057,732,0],[1302,722,1],[602,768,1],[562,876,0],[727,866,0],[1208,840,0],[1324,872,1]];
const fl=([x,y,d])=>{const c=d?"#ea5f93":"#f6a5c2",e=d?"#d84a80":"#ea7fa6";let s="";for(let i=0;i<5;i++){const t=(i*72-90)*Math.PI/180;s+=`<circle cx="${(x+Math.cos(t)*21).toFixed(1)}" cy="${(y+Math.sin(t)*21).toFixed(1)}" r="21" fill="${c}"/>`;}
  return `<g>${s}<circle cx="${x}" cy="${y}" r="15" fill="${e}"/><circle cx="${x}" cy="${y}" r="9" fill="#f7d35c"/></g>`;};
const buds=[[1022,628,40],[1094,675,-30],[1250,668,-40],[1250,790,-40],[640,846,40],[620,910,50],[1262,892,-60]];
const bud=([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 14 L0 34" stroke="#2f6e33" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="12" ry="16" fill="#ef7aa5" stroke="#c94a7a" stroke-width="3"/><path d="M-9 10 Q0 20 9 10" fill="#4f9a45"/></g>`;
module.exports = {
  open: A.open, moundSide: A.moundSide, moundTop: A.moundTop, moundRim: A.moundRim, moundSpecks: A.moundSpecks, hole: A.hole,
  // ↓ 나무
  trunk: `${lines(24,I)}${lines(0,"#9a6a43")}<path d="M958 1205 C955 1150 958 1100 960 1060" fill="none" stroke="#7a4f30" stroke-width="6" stroke-linecap="round"/>`,
  roots: A.roots,
  canopyLine: `<g fill="${I}">${circ(7)}</g>`,
  canopy: `<g fill="#62a352">${circ()}</g>`,
  shade: `<clipPath id="pfc">${circ()}</clipPath><g clip-path="url(#pfc)" fill="#4d8d43"><ellipse cx="640" cy="985" rx="140" ry="40"/><ellipse cx="840" cy="815" rx="120" ry="35"/><ellipse cx="1090" cy="808" rx="120" ry="30"/><ellipse cx="1320" cy="975" rx="140" ry="40"/></g>`,
  hi: `<g fill="#8cc46a"><ellipse cx="712" cy="610" rx="22" ry="15"/><ellipse cx="1030" cy="575" rx="22" ry="14"/></g>`,
  leaves: leaves.map(leaf).join(""),
  buds: buds.map(bud).join(""),
  flowers: flowers.map(fl).join(""),
  close: A.close,
};
