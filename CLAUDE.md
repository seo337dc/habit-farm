# habit farm — 작업 안내 (Claude Code가 자동으로 읽음)

## 프로젝트
- 앱 이름: **habit farm** (습관 농장). 토스인앱(Apps in Toss) 미니앱, 앱 유형: 게임.
- 토스 고유 식별자 `appName`: `mini-garden` (콘솔 등록 전까지는 변경 가능).
- 콘셉트: 《마시멜로 이야기》 모티프. 목표 1개 + 나무 1그루. 매일 목표 달성 → 나무 성장 → 열매 수확.
- 기술: Unity 2D (WebGL 빌드) + 토스 공식 Unity SDK(`apps-in-toss-unity-sdk`, namespace `AppsInToss`). 광고용 자체 .jslib는 필요 없음.
- 기획은 사용자(동찬)가 Gemini로 진행. 이 저장소는 개발.

## 작업 방식 (꼭 지킬 것)
- 사용자는 한국어로 대화. 답변도 한국어로 짧고 쉽게.
- **한 번에 다 만들지 말고 단계별로 하나씩.** 한 단계 끝나면 결과를 보여 주고 확인받은 뒤 다음 단계로.
- 기획 수치가 이상하면 바로 짚어서 물어볼 것 (예: XP와 일수가 안 맞는 경우).
- **규칙을 바꾸면 두 곳을 같이 고칠 것:** Unity C# (`unity/Assets/_Project/FruitHabit/Logic`) 와 웹 미리보기 (`web-preview/index.html`의 `G` 객체).
- 커밋 메시지는 한국어, 무엇을 왜 바꿨는지.

## 폴더
```
unity/Assets/_Project/
  Core/Time/           IClock, Kst(+9 고정, WebGL에 시간대 데이터가 없을 수 있어서), OffsetClock
  FruitHabit/Domain/   SaveData, TreeProgress, GrowthStage, WiltingState, GardenBookEntry, FruitTypes
  FruitHabit/Logic/    GrowthRules(밸런스 수치), HabitService(모든 규칙), RewardAdController, FarmLayout(농장 칸 배치)
  FruitHabit/Presentation/Debug/  OnGUI 테스트 패널(아무 씬에서 Play 시 자동 생성, 임시)
  Bridge/Ads/          RewardAdType, IRewardAdService, MockRewardAdService
  Bridge/Toss/         TossRewardAdService (#if APPS_IN_TOSS_SDK, SDK 설치 전이라 미검증)
  Tests/EditMode/      NUnit 테스트 (asmdef 분리)
web-preview/index.html 규칙 확인용 웹 미리보기 (Unity 빌드 아님). 휴대폰 세로 화면, canvas로 정원 그림
tools/logic-tests/     Unity 없이 .NET으로 로직 테스트 돌리는 프로젝트
docs/                  STRUCTURE.md, HOW-TO-RUN.md(Unity 6 LTS 실행 방법), HANDOFF.md
```
Domain/Logic은 UnityEngine을 쓰지 않음 → Unity 없이 테스트 가능하게 유지할 것.

## 확정된 규칙
- 목표: 프리셋(물 1L 마시기 / 영단어 10개 외우기 / 30분 걷기·운동 / 취침 전 독서 15분) 또는 직접 입력 2~20자.
- 목표 문구 수정은 진행도 유지. (예전 "새 씨앗 심기 = 교체·초기화"는 없앰, 2026-12-04)
- **여러 습관**: 습관 하나 = 나무 한 그루 = **열매 하나**(같은 열매로 두 습관을 동시에 못 키움, 수확을 끝낸 나무는 예외). 최대 습관 수 = 열매 종류 수(지금 5) → 열매를 늘리는 식으로 나중에 확장(동찬 결정 2026-12-04). 새 습관은 교체가 아니라 **추가**. **처음부터 최대 5개(열매 수)까지 자유롭게 추가**(`GrowthRules.HabitSlots`, 미리보기 `habitSlots`, 동찬 결정 2026-12-04). 수확 후 아직 농장으로 안 옮긴 나무도 칸을 차지함. 각 나무가 XP·스트릭·시듦을 따로 가짐. 화면에서 고른 나무(`selectedTreeId`, 미리보기 `S.sel`)에 달성·광고·수확이 적용됨. 미리보기는 정원 위 습관 칩(나무 고르기) + "목표 문구 수정" 옆 파란색 "습관 추가" 버튼(칸이 남으면 NEW 뱃지, 5개가 다 차면 회색으로 눌리지 않음).
- 씨앗 심을 때 열매 선택: 사과(apple) / 복숭아(peach) / 귤(tangerine) / 자두(plum) / 포도(grape). 레몬은 포도로 교체됨.
- XP: 목표 달성 +100 (하루 1회), 물 주기 미니 액션(나무 5번 탭) +20 (그날 달성 후 하루 1회).
- 단계: 씨앗 → 새싹(100XP·1일) → 어린 나무(300·3일) → 꽃봉오리(500·5일) → 수확 가능(700·7일). **XP와 달성 일수 둘 다** 채워야 진입. (하루 120XP여도 7일 전엔 수확 불가, 달성만 해도 7일째 수확). 2026-12-04 동찬 결정: 캐주얼 게임이라 12일 → 7일(일주일)로 줄임. 긴 꾸준함은 연속 기록 보상(예: 21일 황금 열매)으로 따로 채울 예정.
- 날짜: KST(Asia/Seoul) 00:00 기준. 날짜는 `"yyyy-MM-dd"` 문자열로 저장(JsonUtility가 DateTime 저장 못 함).
- 시듦: 1일 누락 → 시듦 주의, 2일+ 누락 → 심각한 시듦. 스트릭만 0, **XP·단계는 깎지 않음**(당분간). 목표 달성하면 시듦 해제, 스트릭 1부터.
- 보상형 광고 (보상은 `userEarnedReward` = 끝까지 봤을 때만):
  - `REWARD_NUTRIENT` 영양제: 시듦 해제 + 끊기기 직전 스트릭 복구 (어제까지를 메운 날로 처리 → 오늘 달성하면 이어짐). 시들었을 때만.
  - `REWARD_SUNLIGHT_BOOST` 햇살: +50~80 XP.
  - `REWARD_DECOR_BONUS`: 꾸미기 재화 +30 (임시 수치).
- 수확: 정원 도감 기록(목표명, 달성 일수, 열매 종류, 심은 날, 수확일) + 꾸미기 재화 +100(임시). **수확하면 열매만 없어지고 나무는 정원에 남음**(`harvestedDate` 설정, 더 자라거나 시들지 않음). "새로 씨앗 뿌리기"(`SowNewSeed`, 미리보기 `G.sowNew`)를 누르면 그 나무가 농장(`SaveData.farmTrees`, 미리보기 `S.farm`)으로 옮겨지고 새 씨앗을 심을 수 있음.

## 미리보기 그림 메모 (web-preview)
- 과일마다 나무가 다름 (`TREE_STYLES`): 사과=둥근 기본, 복숭아=낮고 넓게, 귤=작고 빽빽·윤기, 자두=위로 길쭉·푸른 잎, 포도=덩굴 시렁.
- 나무는 화면(팻말·연속 기록 칸 아래, 좌우 여백) 안에 자동 축소.
- 수확 열매 3개: 바람 없는 기본 모양에서 한 번만 가지를 골라 고정(흔들려도 다른 가지로 안 옮겨 감), 열매끼리 겹치지 않게 최소 간격.
- 과일 모양은 40x40 SVG path 하나로 아이콘(SVG)과 나무 위 열매(canvas Path2D)에 같이 씀.
- 농장 화면(`drawFarm`, C# `FarmLayout`와 같은 배치): Gemini 쿼터뷰 시안(docs 없음, 프로젝트 파일 farm-mockups/gemini-quarterview.jpg) 느낌. 울타리 마당을 비스듬히 본 모습, 뒤/앞 두 줄 밭 칸이 첫 칸 주위로 좌우로 늘어남(`farmCell`), 좌우 스크롤. 잠금 칸 없음. **농장에는 내 모든 나무**(농장으로 옮긴 나무 + 정원에서 키우는 나무를 지금 단계 모습으로)를 심은 날 순서로 놓고, 습관을 더 추가할 수 있으면 맨 끝에 "새 습관 자리" 빈 밭 1칸(아무것도 없으면 빈 밭 1칸만). 키우는 나무를 누르면 정원에서 그 나무로 이동. 그리는 순서는 y가 작은 것부터(뒤→앞). 이동: 휴대폰은 손가락 밀기, PC는 마우스 끌기·휠·좌우 화살표(`.farm-arrow`, 터치 기기에선 CSS로 숨김).
- 정원 화면 배치: 왼쪽 위 목표 팻말 → 바로 아래 "농장 가기" 버튼(`placeOverlays`가 팻말 높이에 맞춰 위치), 나무 위쪽 여백 `TOP = 118`. "나무를 눌러 물 주기" 안내는 정원 그림 아래쪽.

## 테스트
- Unity 없이: `dotnet test tools/logic-tests` (.NET 8 SDK 필요). 현재 29개 통과.
- Unity: Window → General → Test Runner → EditMode → Run All.
- 미리보기: `web-preview/index.html`을 브라우저로 열기. 정원 화면 왼쪽 위(목표 팻말 아래) "농장 가기" 버튼 → 농장 화면(좌우 스크롤). 아래 "테스트 도구": "하루 넘기기"(날짜만), "하루 넘기고 목표 달성"(모든 습관 달성+물 주기, 7번 누르면 수확), "바로 수확 가능 상태로".

## 아직 정할 것 / 다음 단계
- 결정(2026-12-04): 구조를 바꾸지 않고 **확장**. A(농장 땅·꾸미기·동물) B(습관 늘리기) C(도감 보상·황금 열매·계절) D(함께하기) 모두 넣기.
  - 동시에 키우는 습관은 **최대 5개**, 처음부터 자유롭게 추가.
  - 메인 화면에 "농장으로 이동" 버튼 → 농장 화면. 수확한 열매로 동물과 함께 활동.
  - 농장 맵 방향 확정(2026-12-04): Gemini 쿼터뷰 울타리 마당. 잠금 없음, 빈 밭 1칸부터 주위로 늘어남, 좌우 스크롤. 미리보기 구현 완료.
  - 농장맵 참고 이미지(2026-12-04): `docs/references/farm-map-gemini-detail.png` (왼쪽 2그루, 오른쪽 5그루 완성 농장: 우물·우체통·집, 가운데 돌길과 열매 가게, 바구니, 연못·다리, 꽃밭, 나무마다 "목표 · 열매 · 일수" 이름표). 나중에 농장맵을 이 정도로 더 자세하게 다듬을 예정. 이미지의 "수확하면 열려요" 잠금 칸은 쓰지 않음(잠금 없음 결정).
  - 열린 질문: 농장 나무에 열매가 다시 열리게 할지 (지금은 수확 후 열매 없음).
  - 열린 질문(동물): 재화로 구입 vs 수확하면 1마리 찾아옴, 열매 먹이로 호감도. Claude 추천은 docs/HANDOFF.md "아직 정할 것" 참고. 정해지면 동물 목록·호감도 수치부터.
  - 남은 일: C# `FarmLayout.PlotCount`는 아직 농장으로 옮긴 나무만 셈 → 미리보기처럼 키우는 나무까지 세도록 맞출 것.
  - 여러 습관(최대 5) 구현 완료(2026-12-04). 처음부터 5개까지 자유롭게(`GrowthRules.HabitSlotsGrowWithHarvest = false`).
  - 제안 순서: 저장 → 농장 화면+이동 버튼 → 여러 습관(최대 5) → 동물 → 꾸미기 상점 → C → D(토스 친구/공유·서버 확인 필요).
- 다음 추천 순서: 1) 저장 기능(토스 저장소 + Mock, 사용자 확인 후 진행) 2) Unity 실제 게임 화면(미리보기 디자인 기준) 3) 토스 SDK 설치, WebGL 빌드, 토스 앱 샌드박스 테스트, 콘솔 등록·광고 그룹 ID 발급.
- 사용자 회사 PC에서는 Unity Hub가 실행되지 않았음 → 확인은 주로 웹 미리보기로 함.
