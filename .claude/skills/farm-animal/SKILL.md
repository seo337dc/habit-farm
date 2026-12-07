---
name: farm-animal
description: habit farm 농장 동물을 제미나이(또는 받은) 그림으로 새로 만들거나 바꿀 때 사용. 그림을 SVG로 따라 그리고, 부위별로 나눠 움직임(쉬기·특별 동작·걷기·누르면 기쁨)을 넣고, 확인·커밋·배포까지.
---

# 농장 동물 만들기 (그림 → SVG → 움직임)

동찬은 동물 그림을 제미나이로 받아 온다. **새로 지어내지 말고 받은 그림을 그대로 따라 그린다**(동찬 선호, Claude가 새로 그린 시안은 거절됐음).
이미 된 예: 토끼(`RABBIT_PARTS`), 양(`SHEEP_PARTS`), 병아리(`CHICK_PARTS`) — `web-preview/index.html`. 새 동물은 이 셋과 같은 모양으로 만든다.

## 0. 시작 전
- 미리보기 아티팩트(https://claude.ai/artifact/4MrUmUiVEt7X7ZSzCKyZ3w)의 최신 버전이 저장소와 같은지 확인. 동찬이 다른 채팅에서 직접 고치기도 함 → 다르면 바뀐 부분을 저장소로 먼저 옮긴다.
- 받은 그림을 `docs/references/animals/<이름>-gemini.jpg`로 저장(프로젝트 파일 `fruit-habit/animals/`에도 복사).

## 1. 따라 그리기 (원본 좌표 그대로)
- `tools/animal/parts/<이름>.js`에 `module.exports = { 부위: "<path …/>", … }`를 **그리는 순서(뒤 → 앞)** 로 작성. 좌표는 원본 그림 픽셀 그대로(보통 880x1180).
- 부위는 움직일 단위로 나눈다: 귀·꼬리·다리·날개·머리 등은 따로, 나머지는 몸.
- 공통 그림체: 테두리 `#5a3a2c`, 둥근 끝(`stroke-linecap/linejoin="round"`). 농장에서는 58px 정도로 작아지므로 **선 굵기는 원본 기준 11~15**(원본 그림보다 두껍게).
- 머리·몸처럼 테두리가 겹치는 곳은 "채우기 path(테두리 없음) + 테두리만 있는 열린 path" 두 개로 나누면 이음매가 깔끔하다.
- 비교: `node tools/animal/compare.js <원본> tools/animal/parts/<이름>.js /tmp/cmp.png` → 이미지를 보고 맞을 때까지 고친다(모양·비율·발 위치).

## 2. 미리보기에 넣기 (`web-preview/index.html`)
병아리 코드(`CHICK_PARTS` ~ `drawChick`)를 본떠서:
1. `<NAME>_PARTS`, `<NAME>_ORDER`, 위치 변환 `XX_G = x => '<g transform="translate(100 184) scale(-S S) translate(-발X -발Y)">…'`, 좌표 변환 `xxBox(x,y)`.
   - 원본은 왼쪽을 봄 → `scale(-S …)`로 뒤집어 **오른쪽을 보게**(p.face=1이 오른쪽, 걷는 방향 따라 다시 뒤집힘).
   - 발끝(원본) → 200칸의 (100,184). 크기 S: 토끼 .215, 양 .235, 병아리 .18(작은 동물은 작게).
2. `ANIMALS`의 그 동물 줄을 `{ n, fi, <flag>: true, svg: XX_G(ORDER.map(k => PARTS[k]).join("")) }`로 바꿈(HUD 아이콘 등에 쓰임).
3. 부위 이미지 `XX_IMG`, 기준점 `XX_PIV`(돌리는 중심: 귀 뿌리, 다리 위쪽, 엉덩이 등), 수치 객체 `XX`.
4. 상태 함수: `xxInit(p)`(p.<key> = { mode:"rest", t, dur, …, hearts: [] }), `stepXx(p, dt)`, `xxHappy(p)`, `drawXx(g, p, x, y, k, now)`.
   - 쉬기: 숨쉬기(scaleY 1±.02) + 작은 버릇(귀 쫑긋/털기, 고개 갸웃 등).
   - 특별 동작 하나: 그 동물다운 것(양 풀 뜯기, 병아리 모이 쪼기, 토끼 깡충).
   - 이동: `pickSpot(p)`로 목표, `isoP`로 화면 거리, 방향에 따라 `p.face`. 다리를 번갈아 움직이거나 뒤뚱/깡충.
   - 누르면 기쁨: 콩콩 뛰기 + `drawHearts(g, state, x, y, k)` + 소리 글자(메에~, 삐약! 처럼).
   - 그림자 타원은 떠오를수록 작게.
5. 연결 4곳: `initAnimals`(`if (a.<flag>) xxInit(p)`), `stepAnimals`(`if (p.<key>) return stepXx(p, dt)`), `farmFrame`의 petDraws(`if (p.<key>) return drawXx(...)`), 농장 탭(`else if (pet.p.<key>) xxHappy(pet.p)`).

## 3. 확인
- `node tools/animal/frames.js <key> <특별 동작 mode|-> /tmp/frames` → 쉬기·특별 동작·걷기·누르기 장면 PNG와 "오류 없음"을 확인. 이미지를 직접 본다.
- 보여 줄 때는 4장(쉬기, 특별 동작, 이동, 누르면)을 한 장으로 묶어 라벨을 단다.

## 4. 기록·배포
- `CLAUDE.md` "미리보기 그림 메모"에 동물 한 줄(부위, 동작, 수치 이름, 원본 그림 경로), HANDOFF.md 동물 줄 갱신.
- 미리보기 복사: `/mnt/project-files/fruit-habit/preview/fruit-habit-preview.html`.
- 커밋(한국어, 무엇을 왜) → `git push origin main` → 아티팩트 다시 배포(base_version은 방금 확인한 최신 버전).
- 동찬에게: 결과 한 장 + 무엇이 움직이는지 짧게, 다음 동물이나 더 받을 그림(점프·잠자기 등)이 있으면 한 줄.
