// 미리보기 농장에서 동물 한 마리의 동작을 장면별로 찍는다 (쉬기 → 특별 동작 → 걷기 → 누르기).
// 걷기 장면은 mode를 'walk'로 바꾸고 오른쪽 목표를 줌(mode가 없는 토끼는 wait=0으로 출발).
// 사용: node tools/animal/frames.js <동물 키: rb|sh|ck|...> <특별 동작 모드 이름|-> <결과 폴더>
//   동물 키 = initAnimals에서 붙이는 상태 객체 이름(p.rb, p.sh, p.ck ...). 상태 객체에 mode/t/dur가 있다고 가정.
//   특별 동작 예: 양 graze, 병아리 peck. 없으면 "-".
// web-preview/index.html을 임시로 복사해 window.__fh 훅을 넣고 연다(원본 파일은 건드리지 않음).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const os = require('os');
const [key, special, outDir] = process.argv.slice(2);
if (!outDir) { console.error('사용: node frames.js <키> <특별 동작|-> <결과 폴더>'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const src = fs.readFileSync(path.join(__dirname, '../../web-preview/index.html'), 'utf8');
const hook = "  window.__fh = { get pets() { return pets; }, toGrid: (a, b) => toGrid(a, b), get FARM() { return FARM; } };\n  function farmFrame(";
if (!src.includes("  function farmFrame(")) throw new Error('farmFrame을 못 찾음');
const tmp = path.join(os.tmpdir(), 'fh-frames.html'); fs.writeFileSync(tmp, src.replace("  function farmFrame(", hook));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 3 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + tmp); await p.waitForTimeout(300);
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
  await p.click('#sheet button:has-text("물 1L 마시기")'); await p.click('#plant');
  await p.click('#openFarm'); await p.waitForTimeout(500);
  const me = `__fh.pets.find(z => z.${key})`;
  await p.evaluate(`__fh.pets.forEach(z => { if (!z.${key}) { const [u,v] = __fh.toGrid(40, 700); z.u=z.tu=u; z.v=z.tv=v; z.wait = 99; } })`); // 다른 동물은 치움
  await p.evaluate(`{ const q = ${me}; const [u,v] = __fh.toGrid(310, 470); q.u=q.tu=u; q.v=q.tv=v; q.wait = 99; }`);
  const pos = () => p.evaluate(`(() => { const q = __fh.FARM.pets.find(z => z.p.${key}); const s = document.getElementById('farmScroll'); return [q.x - s.scrollLeft, q.y - s.scrollTop, q.p.${key}.mode || ''] })()`);
  const shot = async n => { const r = await pos(); await p.screenshot({ path: path.join(outDir, n + '.png'), clip: { x: r[0] - 60, y: r[1] - 110, width: 120, height: 125 } }); console.log(n, r[2]); };
  await p.waitForTimeout(300); await shot('1-rest');
  if (special !== '-') { await p.evaluate(`{ const q = ${me}; q.${key}.mode = '${special}'; q.${key}.t = 0; q.${key}.dur = 3; }`); await p.waitForTimeout(150); await shot('2-' + special); await p.waitForTimeout(250); await shot('3-' + special); }
  await p.evaluate(`{ const q = ${me}; const [u,v] = __fh.toGrid(470, 470); q.tu=u; q.tv=v; q.wait = 0; if (q.${key}.mode !== undefined) { q.${key}.mode = 'walk'; q.${key}.t = 0; } }`);
  for (let i = 0; i < 3; i++) { await p.waitForTimeout(160); await shot('4-move-' + i); }
  await p.evaluate(`{ const q = ${me}; q.wait = 99; if (q.${key}.mode !== undefined) q.${key}.mode = 'rest'; }`); await p.waitForTimeout(100);
  const r = await pos(); await p.mouse.click(r[0], r[1] - 15); // 누르기 → 기쁨
  await p.waitForTimeout(280); await shot('5-tap'); await p.waitForTimeout(350); await shot('6-tap');
  console.log(errs.length ? '오류: ' + errs.join(' / ') : '오류 없음'); await b.close();
})();
