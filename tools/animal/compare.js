// 원본 그림과 따라 그린 SVG를 나란히 놓고 비교 이미지를 만든다.
// 사용: node tools/animal/compare.js <원본.jpg|png> <부위.js> <결과.png>
//   부위.js = module.exports = { 부위이름: "<path .../>", ... }  (원본 그림 좌표 그대로, 그리는 순서대로)
// 원본 크기(가로x세로)는 자동으로 읽음. Playwright(require('playwright'))가 있어야 함.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [ref, partsFile, out] = process.argv.slice(2);
if (!out) { console.error('사용: node compare.js <원본> <부위.js> <결과.png>'); process.exit(1); }
const parts = require(path.resolve(partsFile)); const svg = Object.values(parts).join('');
const mime = ref.endsWith('.png') ? 'image/png' : 'image/jpeg', b64 = fs.readFileSync(ref).toString('base64');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 760 } });
  await p.setContent(`<body style="margin:0;display:flex;background:#fff"><img id="r" src="data:${mime};base64,${b64}" style="height:740px"><svg id="s" style="height:740px"></svg></body>`);
  await p.waitForFunction(() => document.getElementById('r').complete);
  await p.evaluate(svg => { const r = document.getElementById('r'), s = document.getElementById('s');
    s.setAttribute('viewBox', `0 0 ${r.naturalWidth} ${r.naturalHeight}`); s.innerHTML = svg; }, svg);
  const w = await p.evaluate(() => document.body.scrollWidth); await p.setViewportSize({ width: w, height: 740 });
  await p.screenshot({ path: out }); await b.close(); console.log('저장:', out);
})();
