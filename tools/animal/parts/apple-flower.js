// 제미나이 사과 꽃봉오리(꽃 핀 나무)를 따라 그림. 좌표 = 1920x1920 기준(원본 2048은 scale로 맞춤)
// 둔덕·줄기는 어린 나무(apple-young.js)와 같은 그림, 잎 덩어리를 더 넓게 + 꽃
const Y = require('./apple-young.js');
const blobs=[[620,785,92],[722,705,92],[855,645,100],[1062,632,105],[1200,668,95],[1308,790,95],[760,815,85],[1185,815,85],[975,745,85],[975,660,70],[870,770,80],[1080,770,80]];
const circ=(r0=0,f="")=>blobs.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r+r0}" ${f}/>`).join("");
const fl=(x,y,c)=>{let s="";for(let i=0;i<5;i++){const a=i*1.2566-1.57;s+=`<circle cx="${(x+Math.cos(a)*19).toFixed(1)}" cy="${(y+Math.sin(a)*19).toFixed(1)}" r="19" fill="${c}"/>`;}
  return `<g stroke="#e3a9b3" stroke-width="3">${s}</g><g>${s}</g><circle cx="${x}" cy="${y}" r="11" fill="#f5c330"/>`;};
const P="#f8c9d2", Wt="#fdf7ea";
const flowers=[[650,705,P],[588,762,Wt],[725,825,Wt],[798,640,P],[878,590,P],[874,632,Wt],[895,733,Wt],[1040,733,Wt],[1048,598,Wt],[1080,585,P],[1135,620,Wt],[1155,660,P],[1258,676,P],[1305,763,P],[1205,806,Wt]];
module.exports = {
  open: Y.open, moundSide: Y.moundSide, moundTop: Y.moundTop, moundRim: Y.moundRim, moundSpecks: Y.moundSpecks, hole: Y.hole,
  trunk: Y.trunk, roots: Y.roots,
  canopyLine: `<g fill="#5e3b2c">${circ(7)}</g>`,
  canopy: `<g fill="#62a352">${circ()}</g>`,
  shade: `<clipPath id="afc">${circ()}</clipPath><g clip-path="url(#afc)" fill="#4d8d43"><ellipse cx="640" cy="865" rx="110" ry="40"/><ellipse cx="1290" cy="870" rx="110" ry="40"/><ellipse cx="975" cy="820" rx="80" ry="22"/></g>`,
  hi: `<g fill="#8cc46a"><ellipse cx="775" cy="600" rx="22" ry="15"/><ellipse cx="1030" cy="575" rx="20" ry="14"/><ellipse cx="1215" cy="665" rx="12" ry="10"/></g>`,
  flowers: flowers.map(([x,y,c])=>fl(x,y,c)).join(""),
  close: Y.close,
};
