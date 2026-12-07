// 제미나이 통나무 오두막(2026-12-07)을 따라 그림. 원본 좌표(1792x2400)
const I="#6b3a26", W=10;
const st=(w=W)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>Math.round(n);
const sL=.53, sF=-.535;
let p="";
// 돌 굴뚝
p+=`<path d="M862 640 L960 690 L960 900 L862 900 Z" fill="#a9a4a0" ${st()}/><path d="M960 690 L1060 640 L1060 900 L960 900 Z" fill="#96918d" ${st()}/>`;
[[890,700,22],[930,735,18],[885,760,20],[935,790,22],[990,700,22],[1035,690,18],[1000,750,24],[1040,735,16]].forEach(([x,y,r])=>p+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="#c4bfba" stroke="${I}" stroke-width="5"/>`);
p+=`<path d="M845 600 L960 545 L1077 598 L960 652 Z" fill="#b9b4af" ${st()}/><path d="M845 600 L960 652 L960 694 L845 642 Z" fill="#a9a4a0" ${st()}/><path d="M960 652 L1077 598 L1077 640 L960 694 Z" fill="#96918d" ${st()}/>`;
p+=`<path d="M902 600 L960 572 L1020 598 L960 626 Z" fill="#5d5652" ${st(6)}/>`;
// 벽 바탕
p+=`<path d="M270 1300 L472 1062 L745 1548 L745 2068 L270 1810 Z" fill="#985f43" ${st()}/>`;
p+=`<path d="M745 1548 L1540 1128 L1540 1600 L745 2068 Z" fill="#a0674a" ${st()}/>`;
// 결 무늬
const grain=(x0,y0,s,len,n,seed)=>{let o="";for(let i=0;i<n;i++){const a=((i*97+seed*31)%100)/100, x=x0+a*len, l=30+((i*53+seed)%40);o+=`M${f(x)} ${f(y0+(x-x0)*s)} L${f(x+l)} ${f(y0+(x+l-x0)*s)} `;}return o;};
let g="";
// 왼쪽 벽 통나무 줄
[1400,1505,1605,1705].forEach((y,i)=>{p+=`<path d="M280 ${y} L745 ${f(y+465*sL)}" ${st(8)} fill="none"/>`; g+=grain(320,y-50,sL,380,3,i);});
g+=grain(320,1760,sL,380,3,9);
// 박공 판자
[1180,1240].forEach((y,i)=>{});
p+=`<path d="M360 1205 L600 1332 M300 1270 L660 1460" ${st(7)} fill="none"/>`;
g+=grain(400,1170,sL,150,2,5)+grain(340,1240,sL,250,2,6);
// 앞 벽 통나무 줄
[1640,1740,1835,1925,2010].forEach((y,i)=>{p+=`<path d="M745 ${y} L1540 ${f(y-795*.535)}" ${st(8)} fill="none"/>`; g+=grain(800,y-50,sF,650,4,i+2);});
g+=grain(800,1590,sF,650,3,11);
p+=`<path d="${g}" stroke="#6b3a26" stroke-width="5" stroke-linecap="round" opacity=".55" fill="none"/>`;
// 통나무 끝 (모서리)
const end=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="42" ry="54" fill="#c48a62" ${st(9)}/><path d="M${x-8} ${y-26} Q${x-22} ${y} ${x-8} ${y+26} M${x+4} ${y-12} Q${x-6} ${y} ${x+4} ${y+12}" stroke="${I}" stroke-width="5" fill="none"/>`;
[1350,1454,1554,1654,1760].forEach(y=>p+=end(255,y));
[1180,1280,1380,1480,1575].forEach(y=>p+=end(1545,y));
[1592,1690,1788,1880,1968,2050].forEach(y=>p+=end(735,y));
// 창문
const win=(x,y,w,h,s)=>{const P=(a,b)=>`${f(x+a)} ${f(y+a*s+b)}`;let o="";
 o+=`<path d="M${P(0,0)} L${P(w,0)} L${P(w,h)} L${P(0,h)} Z" fill="#9a6440" ${st(8)}/>`;
 o+=`<path d="M${P(16,16)} L${P(w-16,16)} L${P(w-16,h-16)} L${P(16,h-16)} Z" fill="#6e4a3e" ${st(6)}/>`;
 o+=`<path d="M${P(w/2,16)} L${P(w/2,h-16)} M${P(16,h/2)} L${P(w-16,h/2)}" stroke="#9a6440" stroke-width="14"/>`; return o;};
p+=win(410,1490,170,230,sL)+win(1330,1392,112,150,sF);
p+=`<path d="M1318 ${f(1542+6)} L1460 ${f(1542-130*.535+12)} L1460 ${f(1542-130*.535+30)} L1318 1566 Z" fill="#b5784f" ${st(7)}/>`;
// 문
p+=`<path d="M1080 1560 L1232 1480 L1232 1810 L1080 1892 Z" fill="#6e4a3e" ${st(8)}/><path d="M1130 1534 L1130 1866 M1180 1507 L1180 1838" stroke="${I}" stroke-width="7"/><ellipse cx="1206" cy="1655" rx="9" ry="14" fill="#3e2a22"/>`;
p+=`<path d="M1040 1556 L1078 1536 L1078 1915 L1040 1936 Z" fill="#b5784f" ${st(8)}/><path d="M1232 1460 L1268 1440 L1268 1792 L1232 1812 Z" fill="#b5784f" ${st(8)}/>`;
p+=`<path d="M1025 1535 L1270 1402 L1272 1432 L1028 1566 Z" fill="#c48a5e" ${st(8)}/>`;
// 계단 (위 칸 → 아래 칸)
const box=(a,b,c,d,h,top,side,front)=>`<path d="M${a} L${b} L${c} L${d} Z" fill="${top}" ${st(8)}/><path d="M${a} L${d} L${d.split(' ')[0]} ${+d.split(' ')[1]+h} L${a.split(' ')[0]} ${+a.split(' ')[1]+h} Z" fill="${front}" ${st(8)}/><path d="M${d} L${c} L${c.split(' ')[0]} ${+c.split(' ')[1]+h} L${d.split(' ')[0]} ${+d.split(' ')[1]+h} Z" fill="${side}" ${st(8)}/>`;
p+=box("1030 1878","1262 1752","1395 1822","1160 1948",110,"#b98059","#8f5a3c","#a26748");
p+=`<path d="M1095 1912 L1330 1786" stroke="${I}" stroke-width="6"/>`;
p+=box("1160 1975","1395 1848","1465 1885","1230 2012",50,"#b98059","#8f5a3c","#a26748");
p+=`<path d="M1195 1993 L1430 1866" stroke="${I}" stroke-width="6"/>`;
// 지붕 왼쪽 테두리
p+=`<path d="M462 1028 L170 1278 Q150 1300 172 1318 L244 1316 L482 1072 Z" fill="#7a5240" ${st()}/>`;
// 지붕
p+=`<path d="M745 1555 L1592 1090 Q1604 1112 1588 1124 L762 1570 Q748 1578 742 1562 Z" fill="#6e4a3a" ${st()}/>`;
const A=[482,1030],U=[828,-425],V=[263,522];const P=(s,t)=>[f(A[0]+s*U[0]+t*V[0]),f(A[1]+s*U[1]+t*V[1])];
p+=`<path d="M${P(0,0)} L${P(1,0)} L${P(1,1)} L${P(0,1)} Z" fill="#8a624d" ${st()}/>`;
let rl="";for(let k=1;k<9;k++){const t=k/9;rl+=`M${P(.03,t)} L${P(.99,t)} `;}
let rg="";for(let k=0;k<14;k++){const t=(k*37%90)/100+.05, s=(k*61%80)/100+.05;rg+=`M${P(s,t)} L${P(s+.07,t)} `;}
p+=`<path d="${rl}" ${st(7)} fill="none"/><path d="${rg}" stroke="${I}" stroke-width="5" opacity=".5" stroke-linecap="round" fill="none"/>`;
p+=`<path d="M470 1020 L1306 592 Q1324 598 1316 620 L486 1046 Q462 1052 458 1036 Q458 1022 470 1020 Z" fill="#7a5240" ${st(9)}/><ellipse cx="474" cy="1040" rx="24" ry="30" fill="#7a5240" ${st(9)}/>`;
module.exports={house:p};
require('fs').writeFileSync('art.json',JSON.stringify({house:p}));
