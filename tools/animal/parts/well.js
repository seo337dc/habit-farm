// 제미나이 우물을 따라 그림. 좌표 = 원본을 1493x2000으로 줄인 화면 좌표
const I="#6b3a26", W=10;
const st=(w=W)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const E=(cx,cy,rx,ry,a)=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
const f=n=>Math.round(n);
// 돌 몸통
const RT={cx:748,cy:1135,rx:432,ry:125}, BB={cx:748,cy:1275,rx:432,ry:125}, LB={cx:752,cy:1630,rx:410,ry:110};
const stones=["#d9cfc2","#c9beb2","#e3d9c8","#cdb79c","#bfb3a6"];
let p="";
// 뒤쪽 지붕(어두운 면)
p+=`<path d="M1090 300 L1298 660 Q1308 692 1272 715 L1140 705 L1100 410 Z" fill="#a04a3b" ${st()}/>`;
// 아래 몸통
const lowTop=1290;
p+=`<path d="M342 ${lowTop} L345 ${LB.cy} A${LB.rx} ${LB.ry} 0 0 0 1162 ${LB.cy} L1162 ${lowTop} Z" fill="#c4b8ab"/>`;
// 아래 몸통 돌 2줄 (가로 줄 = 아래로 처진 곡선)
const row=(yEdge,yMid)=>`M345 ${yEdge} Q752 ${2*yMid-yEdge} 1162 ${yEdge}`;
const rows=[[1290,1400],[1455,1535],[LB.cy,LB.cy+LB.ry]];
// 돌 칸 채우기(색) : 각 줄에서 x 경계
const cols=[[345,400,590,815,1030,1162],[345,490,700,940,1162]];
for(let r=0;r<2;r++){const [e0,m0]=rows[r],[e1,m1]=rows[r+1];const cs=cols[r];
 for(let i=0;i<cs.length-1;i++){const x0=cs[i],x1=cs[i+1];
  const yt=x=>{const t=(x-345)/817;return e0*(1-t)**2+2*t*(1-t)*(2*m0-e0)+e0*t*t;};
  const yb=x=>{const t=(x-345)/817;return e1*(1-t)**2+2*t*(1-t)*(2*m1-e1)+e1*t*t;};
  const pad=9;
  p+=`<path d="M${x0+pad} ${f(yt(x0)+pad)} L${x1-pad} ${f(yt(x1)+pad)} L${x1-pad} ${f(yb(x1)-pad)} L${x0+pad} ${f(yb(x0)-pad)} Z" fill="${stones[(i*2+r)%5]}" stroke="#8a6250" stroke-width="7" stroke-linejoin="round"/>`;}}
p+=`<path d="M345 ${lowTop} L345 ${LB.cy} A${LB.rx} ${LB.ry} 0 0 0 1162 ${LB.cy} L1162 ${lowTop}" fill="none" ${st()}/>`;
// 위 띠 (테두리 돌)
p+=`<path d="M316 ${RT.cy} L316 ${BB.cy} A${BB.rx} ${BB.ry} 0 0 0 1180 ${BB.cy} L1180 ${RT.cy} Z" fill="#cdc2b6" ${st()}/>`;
// 띠 돌 이음 (앞면 세로선)
[0.15,0.42,0.68,0.9].forEach((t,i)=>{const a=Math.PI*(1-t);const [x,y]=E(RT.cx,RT.cy,RT.rx,RT.ry,a);
 p+=`<path d="M${f(x)} ${f(y)} L${f(x)} ${f(y+BB.cy-RT.cy)}" stroke="#8a6250" stroke-width="6" stroke-linecap="round" fill="none"/>`;});
[0,0.3,0.55,0.8].forEach((t,i)=>{});
// 윗면 고리
p+=`<ellipse cx="${RT.cx}" cy="${RT.cy}" rx="${RT.rx}" ry="${RT.ry}" fill="#e4d9c9" ${st()}/>`;
// 윗면 돌 이음 (방사)
for(let k=0;k<12;k++){const a=k/12*Math.PI*2+.2;const [x0,y0]=E(RT.cx,RT.cy,RT.rx,RT.ry,a),[x1,y1]=E(735,1142,278,80,a);
 p+=`<path d="M${f(x0)} ${f(y0)} L${f(x1)} ${f(y1)}" stroke="#9a8070" stroke-width="5" stroke-linecap="round"/>`;}
// 구멍 + 물
p+=`<clipPath id="wh"><ellipse cx="735" cy="1142" rx="278" ry="80"/></clipPath>`;
p+=`<ellipse cx="735" cy="1142" rx="278" ry="80" fill="#a59284"/><g clip-path="url(#wh)"><ellipse cx="745" cy="1190" rx="250" ry="60" fill="#806c61"/><path d="M455 1120 L1015 1120 L1015 1080 L455 1080 Z" fill="#8c7a6d" opacity=".5"/></g>`;
p+=`<ellipse cx="735" cy="1142" rx="278" ry="80" fill="none" ${st(8)}/>`;
// 밧줄
p+=`<path d="M738 950 L738 1215" stroke="${I}" stroke-width="24" stroke-linecap="round"/><path d="M738 950 L738 1210" stroke="#c99a68" stroke-width="12"/>`;
// 왼쪽 기둥
p+=`<path d="M360 770 L470 785 L470 1105 L405 1122 L360 1108 Z" fill="#9a6a40" ${st()}/><path d="M360 770 L410 778 L410 1120 L360 1108 Z" fill="#b6814f"/><path d="M360 770 L470 785 L470 1105 L405 1122 L360 1108 Z M410 778 L410 1120" fill="none" ${st()}/>`;
// 오른쪽 기둥
p+=`<path d="M1015 540 L1100 410 L1135 470 L1135 1185 L1065 1205 L1015 1195 Z" fill="#9a6a40"/><path d="M1015 540 L1060 470 L1065 1205 L1015 1195 Z" fill="#b6814f"/><path d="M1015 540 L1100 410 L1135 470 L1135 1185 L1065 1205 L1015 1195 Z M1060 470 L1065 1205" fill="none" ${st()}/>`;
// 굴대
p+=`<path d="M450 855 L1010 915" stroke="${I}" stroke-width="46" stroke-linecap="round"/><path d="M450 855 L1010 915" stroke="#b07a4c" stroke-width="28" stroke-linecap="round"/>`;
// 밧줄 감김
for(let i=0;i<8;i++){const x=620+i*33,y=850+i*6;p+=`<ellipse cx="${x}" cy="${y+30}" rx="22" ry="62" transform="rotate(6 ${x} ${y+30})" fill="#ddb07c" ${st(7)}/>`;}
// 손잡이
p+=`<path d="M1105 945 L1200 950 M1200 945 L1188 1072 M1195 1070 L1310 1072" stroke="${I}" stroke-width="44" stroke-linecap="round" fill="none"/><path d="M1105 945 L1200 950 M1200 945 L1188 1072 M1195 1070 L1310 1072" stroke="#b07a4c" stroke-width="26" stroke-linecap="round" fill="none"/>`;
// 앞 지붕
const A=[390,240],U=[690,105],V=[-180,460];const P=(s,t)=>[f(A[0]+s*U[0]+t*V[0]),f(A[1]+s*U[1]+t*V[1])];
p+=`<path d="M210 700 L905 815 L930 852 Q925 862 905 860 L200 742 Q172 730 180 700 Q190 690 210 700 Z" fill="#a04a3b" ${st()}/>`;
p+=`<path d="M1080 345 L1105 322 Q1118 340 1110 360 L930 852 L905 815 Z" fill="#a04a3b" ${st()}/>`;
p+=`<path d="M${P(0,0)} L${P(1,0)} L${P(1,1)} L${P(0,1)} Z" fill="#c4634f" ${st()}/>`;
// 기와
const tiles=[];for(let k=1;k<=4;k++){const t=k*.2;const n=3,off=(k%2)*.17;
 for(let i=-1;i<n;i++){let s0=i/n+off+.02,s1=(i+1)/n+off-.02;s0=Math.max(s0,0);s1=Math.min(s1,1);if(s1-s0<.05)continue;
  const sm=(s0+s1)/2;tiles.push(`M${P(s0,t-.02)} Q${P(sm,t+.12)} ${P(s1,t-.02)}`);
  if(i>=0&&s1<.99) tiles.push(`M${P(s1,t-.02)} L${P(s1+.02,t-.17)}`);}}
p+=`<path d="${tiles.join(' ')}" fill="none" ${st(7)}/>`;
// 용마루
p+=`<path d="M395 188 L1090 292 Q1118 302 1112 336 L1082 345 L388 240 Q370 212 395 188 Z" fill="#b85a48" ${st()}/>`;
p+=`<path d="M386 240 L1082 345" fill="none" ${st(8)}/>`;
module.exports={well:`<g transform="scale(1.2)">${p}</g>`};
require('fs').writeFileSync('/tmp/fh/well/body.svg',p);
