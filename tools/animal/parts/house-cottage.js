// 제미나이 빨간 지붕 오두막(2026-12-07)을 따라 그림. 원본 좌표(1792x2400)
const I="#6b3a26", W=10;
const st=(w=W)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>Math.round(n);
let p="";
// 굴뚝 (지붕 뒤)
p+=`<path d="M862 640 L960 690 L960 900 L862 900 Z" fill="#b5654d" ${st()}/><path d="M960 690 L1060 640 L1060 900 L960 900 Z" fill="#9e5340" ${st()}/>`;
p+=`<path d="M862 700 L960 750 M862 760 L960 810 M960 750 L1060 700 M960 810 L1060 760 M910 665 L910 725 M1010 715 L1010 665 M910 785 L910 840 M1010 775 L1010 725" stroke="${I}" stroke-width="5" opacity=".6"/>`;
p+=`<path d="M845 600 L960 545 L1077 598 L960 652 Z" fill="#c9765c" ${st()}/><path d="M845 600 L960 652 L960 694 L845 642 Z" fill="#b5654d" ${st()}/><path d="M960 652 L1077 598 L1077 640 L960 694 Z" fill="#9e5340" ${st()}/>`;
p+=`<path d="M902 600 L960 572 L1020 598 L960 626 Z" fill="#7a3a2a" ${st(6)}/>`;
// 왼쪽 벽 (박공 면)
p+=`<path d="M240 1308 L472 1062 L755 1548 L755 2068 Q750 2080 738 2074 L252 1806 Q240 1798 240 1786 Z" fill="#e8c9a8" ${st()}/>`;
// 앞 벽
p+=`<path d="M755 1548 L1535 1128 L1535 1590 Q1535 1606 1520 1614 L768 2072 Q755 2080 755 2068 Z" fill="#f7e2c9" ${st()}/>`;
const win=(x,y,w,h,s)=>{const P=(a,b)=>`${f(x+a)} ${f(y+a*s+b)}`;let o="";
 o+=`<path d="M${P(0,0)} L${P(w,0)} L${P(w,h)} L${P(0,h)} Z" fill="#b07a4c" ${st(8)}/>`;
 o+=`<path d="M${P(16,16)} L${P(w-16,16)} L${P(w-16,h-16)} L${P(16,h-16)} Z" fill="#6e4a3e" ${st(6)}/>`;
 o+=`<path d="M${P(w/2,16)} L${P(w/2,h-16)} M${P(16,h/2)} L${P(w-16,h/2)}" stroke="#b07a4c" stroke-width="14"/>`; return o;};
const sL=.53, sF=-.535;
// 왼쪽 창 + 꽃 상자
p+=win(405,1458,172,225,sL);
const bx=(a,b)=>`${f(360+a)} ${f(1680+a*sL+b)}`;
p+=`<path d="M${bx(0,0)} L${bx(228,0)} L${bx(228,58)} L${bx(0,58)} Z" fill="#8f5638" ${st(8)}/><path d="M${bx(228,0)} L${bx(242,-8)} L${bx(242,48)} L${bx(228,58)} Z" fill="#7a4630" ${st(7)}/>`;
const fc=["#f6c1c8","#f7d98b","#b9dcef","#f6c1c8","#f7d98b","#f2b9d0","#b9dcef"];
p+=`<path d="M${bx(6,2)} Q${bx(110,-30)} ${bx(222,2)}" fill="#a9b98a" ${st(6)}/>`;
fc.forEach((c,i)=>{const a=18+i*32;const [x,y]=bx(a,-10-(i%2)*14).split(' ').map(Number);
 p+=`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-9" rx="7" ry="9" transform="rotate(${r})" fill="${c}" stroke="${I}" stroke-width="3"/>`).join('')}<circle r="4" fill="#e8a34a"/></g>`;});
// 오른쪽 창
p+=win(1330,1372,115,150,sF);
p+=`<path d="M${f(1318)} ${f(1522+12*.535)} L1460 ${f(1522-130*.535+12)} L1460 ${f(1522-130*.535+30)} L1318 ${f(1522+12*.535+18)} Z" fill="#c99a68" ${st(7)}/>`;
// 문
p+=`<path d="M1080 1560 L1232 1480 L1232 1810 L1080 1892 Z" fill="#9dbf94" ${st(8)}/><path d="M1130 1558 L1130 1866 M1180 1531 L1180 1838" stroke="#7a9f72" stroke-width="7"/><ellipse cx="1206" cy="1655" rx="9" ry="14" fill="#6e4a3e" ${st(4)}/>`;
p+=`<path d="M1040 1556 L1078 1536 L1078 1915 L1040 1936 Z" fill="#b07a4c" ${st(8)}/><path d="M1232 1460 L1268 1440 L1268 1792 L1232 1812 Z" fill="#b07a4c" ${st(8)}/>`;
p+=`<path d="M1025 1535 L1270 1402 L1272 1432 L1028 1566 Z" fill="#c99a68" ${st(8)}/>`;
// 지붕 왼쪽 박공 테두리
p+=`<path d="M462 1028 L170 1278 Q150 1300 172 1318 L244 1316 L482 1072 Z" fill="#a04a3b" ${st()}/>`;
// 지붕
p+=`<path d="M745 1555 L1592 1090 Q1604 1112 1588 1124 L762 1570 Q748 1578 742 1562 Z" fill="#a04a3b" ${st()}/>`;
const A=[482,1030],U=[828,-425],V=[263,522];const P=(s,t)=>[f(A[0]+s*U[0]+t*V[0]),f(A[1]+s*U[1]+t*V[1])];
p+=`<path d="M${P(0,0)} L${P(1,0)} L${P(1,1)} L${P(0,1)} Z" fill="#c55e4e" ${st()}/>`;
const tl=[];const R=7;for(let k=1;k<=R;k++){const t=k/R-.03;const n=9,off=(k%2)*.5/n;
 for(let i=-1;i<n;i++){let s0=i/n+off+.008,s1=(i+1)/n+off-.008;s0=Math.max(s0,0.01);s1=Math.min(s1,.99);if(s1-s0<.03)continue;
  const sm=(s0+s1)/2;tl.push(`M${P(s0,t-.02)} Q${P(sm,t+.09)} ${P(s1,t-.02)}`);
  if(s1<.98) tl.push(`M${P(s1,t-.02)} L${P(s1+.004,t-1/R+.03)}`);}}
p+=`<path d="${tl.join(' ')}" fill="none" ${st(7)}/>`;
// 용마루
p+=`<path d="M470 1020 L1306 592 Q1324 598 1316 620 L486 1046 Q462 1052 458 1036 Q458 1022 470 1020 Z" fill="#b25845" ${st(9)}/><ellipse cx="474" cy="1040" rx="24" ry="30" fill="#b25845" ${st(9)}/>`;
module.exports={house:p};
require('fs').writeFileSync('art.json',JSON.stringify({house:p}));
