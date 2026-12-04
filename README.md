# habit farm (`mini-garden`)

토스인앱(Apps in Toss) 미니앱. 습관 농장: 목표를 매일 달성하면 나무가 자라 열매를 맺는 습관 게임. Unity 2D (WebGL) + 토스 공식 Unity SDK.

## 폴더
- `unity/` Unity 프로젝트 (코드는 `unity/Assets/_Project/`) (Core / FruitHabit / Bridge / Tests). 구조는 `docs/STRUCTURE.md`
- `web-preview/index.html` 규칙 확인용 웹 미리보기 (Unity 빌드 아님)
- `docs/HOW-TO-RUN.md` Unity에서 실행하는 방법
- `docs/HANDOFF.md` 다른 PC에서 이어서 작업하는 방법 (Claude Code 에이전트 포함)
- `tools/logic-tests` Unity 없이 로직 테스트: `dotnet test tools/logic-tests`

## 규칙 요약
- 하루 목표 달성 +100 XP, 물 주기 보너스 +20 XP (하루 1회)
- 단계: 씨앗 → 새싹(100XP·1일) → 어린 나무(360·4일) → 꽃봉오리(810·8일) → 수확 가능(1260·12일). XP와 달성 일수 둘 다 필요
- KST 00:00 기준. 1일 누락 = 시듦 주의, 2일+ = 심각한 시듦. 스트릭만 초기화, XP 유지
- 영양제 광고: 시듦 해제 + 끊기기 전 스트릭 복구. 보상은 광고를 끝까지 봤을 때만
- 씨앗 심을 때 열매 선택 (사과/복숭아/귤/자두/포도), 수확 시 정원 도감에 기록

## 테스트
Unity: Window → General → Test Runner → EditMode → Run All
