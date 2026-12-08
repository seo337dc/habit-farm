// 제미나이 사과나무 수확 가능 모습을 따라 그림. 꽃봉오리(apple-flower.js)와 같은 둔덕·줄기·잎 덩어리 + 사과
// 사과 그림은 apple-fruit.js(제미나이 사과 아이콘을 따라 그린 40x40)를 줄여서 씀
const F = require('./apple-flower.js'), A = require('./apple-fruit.js');
const ap = (x, y, s = 2) => `<g transform="translate(${x - 20 * s} ${y - 25 * s}) scale(${s})">${A.svg}</g>`;
const onLeaves = [[587,770],[652,712],[795,650],[882,622],[722,832],[897,735],[1075,600],[1155,662],[1257,685],[1040,735],[1307,770],[1203,815]];
const hanging = [[660,900],[778,910],[1170,905],[1262,893]]; // 잎 덩어리 아래로 매달린 사과(잎 뒤에 먼저 그림)
module.exports = {
  open: F.open, moundSide: F.moundSide, moundTop: F.moundTop, moundRim: F.moundRim, moundSpecks: F.moundSpecks, hole: F.hole,
  trunk: F.trunk, roots: F.roots,
  hanging: hanging.map(([x, y]) => ap(x, y)).join(""),
  canopyLine: F.canopyLine, canopy: F.canopy, shade: F.shade.replace(/afc/g, "ahc"), hi: F.hi,
  apples: onLeaves.map(([x, y]) => ap(x, y)).join(""),
  close: F.close,
};
