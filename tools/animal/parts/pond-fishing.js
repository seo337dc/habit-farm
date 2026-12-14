// 낚시터 연못(연못 업그레이드, 2026-12-14 동찬): 제미나이 그림 docs/references/farm/pond-fishing-gemini.png 를 따라 그림.
// 돌 테두리·물은 연못(pond.js)과 거의 같아서 그대로 쓰고, 연잎·꽃 자리만 옮김. 데크·낚싯대·양동이는 fishing.js 부위를 그림에 맞춰 옮기고 크기를 바꿈.
// 결과 좌표 = 원본 2048 기준
const P = require("./pond.js"), F = require("./fishing.js");
const I = "#5e3b2c";
const pond = s => `<g transform="scale(1.0667)">${s}</g>`;                 // pond.js 는 1920 좌표
const dock = s => `<g transform="translate(548 132) scale(.66)">${s}</g>`;   // 데크(기둥·판자)
const rod = s => `<g transform="translate(12 8.6) scale(.93)">${s}</g>`;     // 낚싯대·줄·찌(그림에선 데크 왼쪽 앞)
const pail = s => `<g transform="translate(-8 -29) scale(.95)">${s}</g>`;    // 양동이(데크 가운데)
module.exports = {
  water: pond(P.water + P.shine),
  pads: pond(`<g transform="translate(-57 193) scale(.86)">${P.pads}</g>`),
  flower: pond(`<g transform="translate(-337 200)">${P.flower}</g>`),
  back: pond(P.back),
  ripples: `<path d="M640 872 q40 14 80 0 M655 892 q25 8 50 0 M845 965 q35 14 75 2 M1170 1120 q40 12 80 -2" fill="none" stroke="#cfe5ee" stroke-width="7" stroke-linecap="round"/>`,
  dock: dock(F.backPost + F.leftPost + F.planks),
  pail: pail(F.shadow + F.bucket),
  rod: rod(F.rodLine + F.float + F.rod),
  posts: dock(F.frontPost + F.rightPost),
  front: pond(P.front + P.grass),
};
