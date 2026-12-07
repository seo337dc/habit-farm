// 제미나이 풍차 농가(2026-12-07)를 따라 그림. 원본 좌표(1792x2400)
const I="#6b3a26", W=10;
const st=(w=W)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>Math.round(n);
let p="";
// 풍차 탑 (집 뒤)
p+=`<path d="M1040 700 L1440 700 L1495 1520 Q1495 1620 1320 1668 L1000 1668 Z" fill="#f6efea" ${st()}/>`;
p+=`<path d="M1380 720 L1440 720 L1492 1520 Q1490 1590 1420 1630 Z" fill="#ebe1da"/>`;
p+=`<path d="M1440 700 L1495 1520 Q1495 1620 1320 1668" fill="none" ${st()}/>`;
// 탑 창문 (아치)
p+=`<path d="M1352 1080 L1352 990 Q1352 950 1382 950 Q1412 950 1412 990 L1412 1080 Z" fill="#6e4a3e" ${st(8)}/><path d="M1340 1080 L1424 1074 L1424 1092 L1340 1098 Z" fill="#c99a68" ${st(7)}/>`;
// 탑 지붕 (원뿔)
const cone="M1195 352 Q1210 332 1226 352 L1452 612 Q1468 640 1446 664 Q1310 790 1160 772 Q1050 762 1000 694 Q976 662 988 612 Z";
p+=`<clipPath id="cn"><path d="${cone}"/></clipPath><path d="${cone}" fill="#b85c48"/>`;
let sc="";for(let r=0;r<7;r++){const y=430+r*50, half=60+r*68; const n=2+r; for(let i=0;i<n;i++){const x0=1210-half+i*(2*half/n)+(r%2)*half/n/2, x1=x0+2*half/n; sc+=`M${f(x0)} ${y+r*6} Q${f((x0+x1)/2)} ${y+r*6+60} ${f(x1)} ${y+r*6} `;}}
p+=`<g clip-path="url(#cn)"><path d="${sc}" fill="none" stroke="${I}" stroke-width="6"/><path d="M1300 380 L1460 640 L1460 800 L1330 800 Z" fill="#000" opacity=".08"/></g><path d="${cone}" fill="none" ${st()}/>`;
// 집 왼쪽 벽 (박공 면)
p+=`<path d="M240 1308 L472 1062 L750 1548 L750 2072 Q745 2082 735 2078 L252 1806 Q240 1798 240 1786 Z" fill="#f6dfb8" ${st()}/>`;
// 집 앞 벽
p+=`<path d="M750 1548 L1322 1252 L1322 1735 Q1322 1745 1312 1750 L762 2074 Q750 2080 750 2072 Z" fill="#fcefdc" ${st()}/>`;
// 창문
const win=(x,y,w,h,s)=>{const P=(a,b)=>`${f(x+a)} ${f(y+a*s+b)}`;let o="";
 o+=`<path d="M${P(0,0)} L${P(w,0)} L${P(w,h)} L${P(0,h)} Z" fill="#b07a4c" ${st(8)}/>`;
 o+=`<path d="M${P(14,14)} L${P(w-14,14)} L${P(w-14,h-14)} L${P(14,h-14)} Z" fill="#6e4a3e" ${st(6)}/>`;
 o+=`<path d="M${P(w/2,14)} L${P(w/2,h-14)} M${P(14,h/2)} L${P(w-14,h/2)}" stroke="#b07a4c" stroke-width="12"/><path d="M${P(w/2,14)} L${P(w/2,h-14)} M${P(14,h/2)} L${P(w-14,h/2)}" stroke="${I}" stroke-width="3" opacity=".5"/>`;
 o+=`<path d="M${P(-12,h-4)} L${P(w+12,h-4)} L${P(w+12,h+18)} L${P(-12,h+18)} Z" fill="#c99a68" ${st(7)}/>`; return o;};
const sL=.55, sF=-.58;
p+=win(432,1262,92,126,sL)+win(330,1566,92,126,sL)+win(552,1702,92,126,sL);
p+=win(838,1548,84,118,sF)+win(838,1790,84,118,sF)+win(1160,1372,84,116,sF)+win(1178,1596,84,116,sF);
// 문
p+=`<path d="M990 1745 L1110 1676 L1110 1890 L990 1958 Z" fill="#9dbde0" ${st(8)}/><path d="M1030 1722 L1030 1936 M1070 1700 L1070 1912" stroke="#7d9fc6" stroke-width="6"/><circle cx="1092" cy="1782" r="11" fill="#6e4a3e" ${st(4)}/>`;
p+=`<path d="M968 1748 L996 1732 L996 1966 L968 1980 Z" fill="#b07a4c" ${st(8)}/><path d="M1106 1668 L1134 1652 L1134 1880 L1106 1896 Z" fill="#b07a4c" ${st(8)}/>`;
p+=`<path d="M955 1720 L1145 1610 L1150 1640 L960 1752 Z" fill="#c99a68" ${st(8)}/>`;
// 지붕 왼쪽 박공 테두리
p+=`<path d="M462 1028 L170 1278 Q150 1300 172 1318 L244 1316 L482 1072 Z" fill="#a04a3b" ${st()}/>`;
// 지붕 앞면 + 처마 두께
p+=`<path d="M745 1555 L1352 1200 Q1360 1222 1345 1232 L762 1570 Q748 1578 742 1562 Z" fill="#a04a3b" ${st()}/>`;
const A=[482,1030],U=[608,-296],V=[262,524];const P=(s,t)=>[f(A[0]+s*U[0]+t*V[0]),f(A[1]+s*U[1]+t*V[1])];
p+=`<path d="M${P(0,0)} L${P(1,0)} L${P(1,1)} L${P(0,1)} Z" fill="#bb5f4a" ${st()}/>`;
const tl=[];const R=7;for(let k=1;k<=R;k++){const t=k/R-.03;const n=6,off=(k%2)*.5/n;
 for(let i=-1;i<n;i++){let s0=i/n+off+.012,s1=(i+1)/n+off-.012;s0=Math.max(s0,0.01);s1=Math.min(s1,.99);if(s1-s0<.04)continue;
  const sm=(s0+s1)/2;tl.push(`M${P(s0,t-.02)} Q${P(sm,t+.08)} ${P(s1,t-.02)}`);
  if(s1<.98&&k<R+1) tl.push(`M${P(s1,t-.02)} L${P(s1+.006,t-1/R+.03)}`);}}
p+=`<path d="${tl.join(' ')}" fill="none" ${st(7)}/>`;
// 용마루
p+=`<path d="M470 1020 L1086 722 Q1102 730 1094 750 L486 1046 Q462 1052 458 1036 Q458 1022 470 1020 Z" fill="#b25845" ${st(9)}/><ellipse cx="474" cy="1040" rx="24" ry="30" fill="#b25845" ${st(9)}/>`;
// 풍차 날개 (따로, 중심 0,0 / 앞에서 본 모양 → 그릴 때 기울임 행렬 M 적용)
let s="";
for(let a=0;a<4;a++){s+=`<g transform="rotate(${a*90})">`;
 s+=`<path d="M-10 -40 L10 -40 L10 -400 L-10 -400 Z" fill="#c48a55" ${st(9)}/>`;
 s+=`<path d="M12 -130 L86 -130 L86 -395 L12 -395 Z" fill="#e8bb84" ${st(9)}/>`;
 s+=`<path d="M36 -136 L36 -390 M60 -136 L60 -390" stroke="#c48a55" stroke-width="8"/>`;
 s+=`<path d="M12 -200 L86 -200 M12 -270 L86 -270 M12 -335 L86 -335" stroke="#b07a4c" stroke-width="6"/></g>`;}
s+=`<circle r="52" fill="#c99a68" ${st(9)}/><circle r="22" fill="#9a6a40" ${st(7)}/>`;
const M=[.547,.52,-.52,.85], hub=[1428,768];
module.exports={house:p, sails:`<g transform="translate(${hub}) matrix(${M},0,0) rotate(15)">${s}</g>`};
require('fs').writeFileSync('art.json',JSON.stringify({house:p,sails:s,M,hub}));
