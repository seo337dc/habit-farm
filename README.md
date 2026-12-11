# habit farm (`mini-garden`)

토스인앱(Apps in Toss) 미니게임. 습관 농장: 목표를 매일 달성하면 나무가 자라 열매를 맺는 습관 게임.
웹(HTML/JS + canvas) + 토스 웹 SDK(`@apps-in-toss/web-framework`)로 만듦.

## 폴더
- `web-preview/index.html` 게임 전체(규칙 `G` 객체 + 정원·농장 그림). 브라우저로 열면 바로 실행
- `tools/animal/` 제미나이 그림을 SVG로 따라 그리는 도구
- `docs/HANDOFF.md` 이어서 작업하는 방법·진행 상황, `docs/ECONOMY.md` 재화·열매 계획, `docs/references/` 참고 그림
- 규칙과 결정은 `CLAUDE.md`

## 규칙 요약
- 목표 달성 +100 XP(하루 1번), 물 주기 +20 XP
- 씨앗 → 새싹(100XP·1일) → 어린 나무(300·3일) → 꽃봉오리(500·5일) → 수확 가능(700·7일). XP와 달성 일수 둘 다 필요
- KST 00:00 기준. 1일 놓침 = 시듦 주의, 2일+ = 심각한 시듦. 연속 기록만 0, XP 유지
- 보상형 광고(영양제·햇살·꾸미기 재화)는 끝까지 봤을 때만 보상
- 습관 최대 5개(열매 5종), 수확한 나무는 농장으로
