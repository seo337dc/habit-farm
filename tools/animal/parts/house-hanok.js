// 제미나이 초가집(2026-12-07)을 따라 그림. 원본 좌표(1792x2400)
const I="#6b3a26", W=10;
const st=(w=W)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>Math.round(n);
const sL=.53, sF=-.535;
const quad=(x,y,w,h,s,o)=>{const P=(a,b)=>`${f(x+a)} ${f(y+a*s+b)}`;return `<path d="M${P(0,0)} L${P(w,0)} L${P(w,h)} L${P(0,h)} Z" ${o}/>`;};
let p="";
// 디딤돌
const stone=(x,y,w,h)=>`<path d="M${x} ${y} Q${x+w*.5} ${y-h*.6} ${x+w} ${y-h*.2} Q${x+w+18} ${y+h*.3} ${x+w-10} ${y+h*.6} Q${x+w*.5} ${y+h*1.1} ${x+6} ${y+h*.7} Q${x-14} ${y+h*.3} ${x} ${y} Z" fill="#b3aca6" ${st(8)}/>`;
p+=stone(345,1900,200,70)+stone(1060,1910,200,60);
// 그림자 띠(기단)
p+=`<path d="M270 1790 L720 2030 L770 2000 L320 1770 Z" fill="#c7c0b8" opacity=".7"/>`;
// 왼쪽(박공 끝) 벽
p+=`<path d="M290 1310 L705 1530 L705 1995 L290 1775 Z" fill="#fbf0df" ${st()}/>`;
// 오른쪽(긴) 벽
p+=`<path d="M770 1530 L1500 1140 L1500 1535 L770 1930 Z" fill="#fdf3e4" ${st()}/>`;
// 나무 들보
[[1380],[1550],[1720]].forEach(([y])=>p+=quad(290,y,415,22,sL,`fill="#a8714a" ${st(7)}`));
[[1590],[1760]].forEach(([y])=>p+=quad(770,y,470,22,sF,`fill="#a8714a" ${st(7)}`));
p+=quad(1285,1310,215,22,sF,`fill="#a8714a" ${st(7)}`)+quad(1285,1440,215,22,sF,`fill="#a8714a" ${st(7)}`);
// 창살 문
const lattice=(x,y,w,h,s)=>{let o=quad(x,y,w,h,s,`fill="#9a6440" ${st(8)}`);
 [0,1].forEach(k=>{const lx=x+14+k*(w/2), lw=w/2-28;o+=quad(lx,y+14+(lx-x)*s,lw,h-28,s,`fill="#d9c19c" ${st(6)}`);
  let g="";for(let i=1;i<5;i++){const a=lw*i/5;g+=`M${f(lx+a)} ${f(y+14+(lx-x+a)*s)} L${f(lx+a)} ${f(y+h-14+(lx-x+a)*s)} `;}
  for(let j=1;j<9;j++){const b=14+(h-28)*j/9;g+=`M${f(lx)} ${f(y+b+(lx-x)*s)} L${f(lx+lw)} ${f(y+b+(lx-x+lw)*s)} `;}
  o+=`<path d="${g}" stroke="#7a4a30" stroke-width="5"/>`;});return o;};
p+=lattice(362,1462,236,322,sL)+lattice(900,1545,240,310,sF);
// 작은 창
p+=lattice(1335,1320,90,120,sF).replace(/<path d="M[^"]*" stroke="#7a4a30"[^>]*\/>/g,m=>m);
// 기둥
const post=(x,y0,y1,w)=>`<path d="M${x} ${y0} L${x+w} ${y0} L${x+w} ${y1} L${x} ${y1} Z" fill="#a8714a" ${st(8)}/><path d="M${x+w*.35} ${y0+10} L${x+w*.35} ${y1-10}" stroke="#c48a5e" stroke-width="8"/>`;
p+=post(240,1290,1785,50)+post(1235,1270,1700,48)+post(1495,1110,1540,36);
// 툇마루
p+=`<path d="M780 1948 L1500 1552 L1568 1580 L848 1978 Z" fill="#d9a777" ${st(8)}/><path d="M780 1948 L848 1978 L848 2010 L780 1980 Z" fill="#b98059" ${st(8)}/><path d="M848 1978 L1568 1580 L1568 1612 L848 2010 Z" fill="#c48a5e" ${st(8)}/>`;
p+=`<path d="M830 2005 L866 2005 L866 2062 L830 2062 Z" fill="#a8714a" ${st(7)}/><path d="M1530 1612 L1566 1606 L1566 1660 L1530 1666 Z" fill="#a8714a" ${st(7)}/>`;
// 앞 기둥 + 주춧돌
p+=`<path d="M690 1990 L770 1990 Q790 2030 770 2050 L700 2058 Q676 2030 690 1990 Z" fill="#b3aca6" ${st(8)}/><path d="M228 1770 L300 1770 Q318 1800 300 1822 L236 1826 Q214 1800 228 1770 Z" fill="#b3aca6" ${st(8)}/>`;
p+=post(705,1515,2000,62);
// 박 + 옥수수
p+=`<path d="M1340 1300 L1340 1330" stroke="${I}" stroke-width="5"/><path d="M1340 1328 Q1322 1340 1328 1358 Q1306 1376 1316 1400 Q1340 1420 1364 1400 Q1374 1376 1352 1358 Q1358 1340 1340 1328 Z" fill="#e7b25a" ${st(6)}/>`;
p+=`<path d="M1470 1220 L1470 1250" stroke="${I}" stroke-width="5"/>${[-22,0,22].map(d=>`<ellipse cx="${1470+d}" cy="${1300}" rx="14" ry="44" transform="rotate(${d*.8} ${1470+d} 1260)" fill="#e9b44c" ${st(5)}/>`).join('')}`;
// 처마 고리(문고리)
p+=`<path d="M830 1530 L830 1590" stroke="${I}" stroke-width="6"/><ellipse cx="830" cy="1600" rx="16" ry="12" fill="#c9b49a" ${st(5)}/>`;
// 초가 지붕
const roof="M170 1250 Q150 1180 210 1140 Q240 1060 320 1000 Q420 930 560 850 Q700 780 900 700 Q1060 610 1200 585 Q1330 580 1385 640 Q1500 680 1560 780 Q1650 880 1630 960 Q1640 1050 1590 1080 Q1540 1110 1500 1115 Q1470 1200 1400 1210 Q1330 1280 1250 1290 Q1170 1350 1100 1360 Q1030 1420 960 1420 Q880 1490 800 1490 Q750 1530 700 1520 Q640 1520 600 1480 Q530 1480 480 1430 Q410 1430 360 1380 Q300 1360 250 1310 Q180 1300 170 1250 Z";
p+=`<clipPath id="th"><path d="${roof}"/></clipPath><path d="${roof}" fill="#f0c378"/>`;
let r=`<g clip-path="url(#th)">`;
// 박공 끝(왼쪽 아래) 어두운 면
r+=`<path d="M100 1100 Q300 980 560 940 Q640 1000 700 1060 Q720 1300 720 1560 L100 1560 Z" fill="#e2a65e"/>`;
// 층 경계 물결선
const wave=(pts,amp)=>{let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];const n=4;for(let k=1;k<=n;k++){const t=k/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;const px=x0+(x1-x0)*(t-.5/n),py=y0+(y1-y0)*(t-.5/n)+amp;d+=` Q${f(px)} ${f(py)} ${f(x)} ${f(y)}`;}}return d;};
r+=`<path d="${wave([[200,1180],[420,1300],[700,1400],[1100,1230],[1580,960]],26)}" fill="none" ${st(7)}/>`;
r+=`<path d="${wave([[260,1060],[460,1140],[700,1230],[1100,1060],[1520,820]],24)}" fill="none" ${st(7)}/>`;
// 짚 결
let s="";for(let i=0;i<46;i++){const x=200+((i*137)%1400), y=700+((i*211)%720);const yy=Math.max(y, 1300-x*.42);s+=`M${x} ${yy} q${(i%3)-1*8} 40 ${(i%2?14:-10)} 80 `;}
r+=`<path d="${s}" stroke="#a86a32" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`;
r+=`</g>`;
p+=r+`<path d="${roof}" fill="none" ${st()}/>`;
// 용마루 다발
const ridge="M560 880 L1240 590 Q1330 578 1385 640 Q1440 690 1430 730 L720 1045 Q690 1062 650 1050 Q600 1062 560 1040 Q470 1030 460 968 Q456 900 560 880 Z";
p+=`<path d="${ridge}" fill="#f4cc85" ${st()}/><path d="M560 880 Q690 910 720 1045" fill="none" ${st(7)}/><path d="M640 1010 L1410 690" stroke="#d99d52" stroke-width="14" opacity=".6"/>`;
p+=`<path d="M840 790 l14 50 M1000 720 l12 46 M1160 650 l12 44 M900 870 l10 40 M1080 800 l10 40" stroke="#a86a32" stroke-width="5" stroke-linecap="round"/>`;
module.exports={house:p};
require('fs').writeFileSync('art.json',JSON.stringify({house:p}));
