// 제미나이 빨간 헛간(2026-12-07)을 따라 그림. 원본 좌표(1792x2400)
const I="#6b3a26", W=10, C="#fbefd8";
const st=(w=W)=>`stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const f=n=>Math.round(n);
const sL=.54, sF=-.545;
const band=(d,w=36)=>`<path d="${d}" fill="none" stroke="${I}" stroke-width="${w+18}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
let p="";
// 오른쪽(긴) 벽
p+=`<path d="M850 1545 L1610 1130 L1610 1620 L850 2060 Z" fill="#df7a68" ${st()}/>`;
let l="";for(let i=1;i<6;i++){const y=1545+i*86;l+=`M850 ${y} L1610 ${f(y-760*.545)} `;}
p+=`<path d="${l}" stroke="${I}" stroke-width="6"/>`;
// 앞(박공) 벽
p+=`<path d="M215 1195 L345 950 L535 945 L700 1110 L805 1515 L850 1545 L850 2058 L210 1712 Z" fill="#de7766" ${st()}/>`;
l="";for(let i=0;i<10;i++){const y=1000+i*86;l+=`M215 ${y} L850 ${f(y+635*sL)} `;}
p+=`<clipPath id="gw"><path d="M215 1195 L345 950 L535 945 L700 1110 L805 1515 L850 1545 L850 2058 L210 1712 Z"/></clipPath><path d="${l}" stroke="${I}" stroke-width="6" clip-path="url(#gw)"/>`;
// 둥근 창
p+=`<ellipse cx="530" cy="1168" rx="76" ry="82" fill="${C}" ${st(9)}/><ellipse cx="530" cy="1168" rx="52" ry="58" fill="#3f3a3a" ${st(7)}/><path d="M530 1112 L530 1224 M478 1150 L582 1186" stroke="${C}" stroke-width="12"/>`;
// 가로 띠 (박공과 아래 벽 사이)
p+=band("M205 1172 L835 1512",30);
// 문
const leaf=(x,y,w,h)=>{const P=(a,b)=>`${f(x+a)} ${f(y+a*sL+b)}`;
 return `<path d="M${P(0,0)} L${P(w,0)} L${P(w,h)} L${P(0,h)} Z" fill="#b9503f" ${st(8)}/>`+band(`M${P(14,14)} L${P(w-14,14)} L${P(w-14,h-14)} L${P(14,h-14)} Z M${P(14,14)} L${P(w-14,h-14)} M${P(w-14,14)} L${P(14,h-14)}`,16);};
p+=`<path d="M320 1355 L715 1568 L715 1995 L320 1782 Z" fill="${C}" ${st(8)}/>`;
p+=leaf(336,1372,180,400)+leaf(524,1474,180,400);
p+=band("M300 1330 L765 1580",26);
// 오른쪽 창
const P2=(a,b)=>`${f(1015+a)} ${f(1600+a*sF+b)}`;
p+=`<path d="M${P2(0,0)} L${P2(155,0)} L${P2(155,180)} L${P2(0,180)} Z" fill="${C}" ${st(8)}/><path d="M${P2(22,22)} L${P2(133,22)} L${P2(133,158)} L${P2(22,158)} Z" fill="#3f3a3a" ${st(7)}/><path d="M${P2(77,22)} L${P2(77,158)} M${P2(22,90)} L${P2(133,90)}" stroke="${C}" stroke-width="11"/>`;
// 모서리 띠
p+=band("M210 1200 L210 1712",28)+band("M850 1548 L850 2050",44)+band("M1610 1140 L1610 1615",28);
// 지붕
p+=`<path d="M330 915 L540 912 L1300 475 L1100 480 Z" fill="#5f5958" ${st()}/>`;
p+=`<path d="M540 912 L1300 475 L1505 662 L720 1100 Z" fill="#706a68" ${st()}/>`;
p+=`<path d="M720 1100 L1505 662 L1618 1062 L838 1525 Z" fill="#6d6765" ${st()}/>`;
l="";[.25,.5,.75].forEach(t=>{l+=`M${f(540+180*t)} ${f(912+188*t)} L${f(1300+205*t)} ${f(475+187*t)} `;});
[.2,.4,.6,.8].forEach(t=>{l+=`M${f(720+118*t)} ${f(1100+425*t)} L${f(1505+113*t)} ${f(662+400*t)} `;});
[.5].forEach(t=>{l+=`M${f(330+210*t)} 914 L${f(1100+200*t)} 478 `;});
p+=`<path d="${l}" stroke="#3a2a24" stroke-width="7" stroke-linecap="round"/>`;
// 처마 띠 + 박공 띠
p+=band("M860 1540 L1660 1098",34);
p+=band("M130 1178 L330 918 L540 914 L720 1100 L838 1528",38);
p+=`<path d="M128 1150 L172 1128 L172 1186 L128 1210 Z" fill="${C}" ${st(8)}/>`;
// 지붕 위 작은 탑(큐폴라) + 풍향계
p+=`<path d="M822 615 L930 660 L930 765 L822 712 Z" fill="#de7766" ${st(8)}/><path d="M930 660 L1022 612 L1022 712 L930 765 Z" fill="#c8604f" ${st(8)}/>`;
p+=band("M836 625 L836 718",14)+band("M914 660 L914 755",14)+band("M944 655 L944 752",14)+band("M1008 622 L1008 712",14);
p+=`<path d="M920 500 L805 602 L930 655 Z" fill="#5f5958" ${st(8)}/><path d="M920 500 L930 655 L1042 600 Z" fill="#4c4645" ${st(8)}/>`;
p+=`<path d="M920 500 L920 440 M880 478 L962 436" stroke="${I}" stroke-width="9" stroke-linecap="round"/><path d="M962 436 L944 430 L952 450 Z M880 478 L870 468 M880 478 L872 490" fill="${I}" ${st(7)}/>`;
module.exports={house:p};
require('fs').writeFileSync('art.json',JSON.stringify({house:p}));
