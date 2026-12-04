# 다른 PC에서 이어서 작업하기

## 1. 준비 (처음 한 번)
1. 저장소 받기
   ```
   git clone https://github.com/seo337dc/habit-farm.git
   cd habit-farm
   ```
2. Claude Code 설치: https://claude.com/claude-code (터미널에서 `claude` 실행)
3. (선택) Unity 없이 로직 테스트를 돌리려면 .NET 8 SDK 설치 → `dotnet test tools/logic-tests`
4. (선택) Unity 6 LTS 실행 방법은 `docs/HOW-TO-RUN.md`

## 2. Claude Code에서 시작하기
저장소 폴더에서 `claude`를 실행하면 `CLAUDE.md`(프로젝트 규칙과 현재 상태)를 자동으로 읽어요.

**가장 쉬운 방법: habit-farm 에이전트 쓰기**
```
habit-farm 에이전트로 이어서 작업하자. 지금 상태 요약하고 다음 단계 추천해 줘.
```

**에이전트 없이 붙여 넣는 시작 프롬프트**
```
habit farm(토스인앱 습관 나무 게임) 개발을 이어서 할 거야.
CLAUDE.md를 먼저 읽고, 지금까지 된 것과 아직 정할 것을 짧게 요약해 줘.
그다음 다음 단계를 추천하고, 내가 확인하면 한 단계씩만 진행해 줘.
규칙을 바꾸면 Unity C#과 web-preview를 같이 고치고 테스트(dotnet test tools/logic-tests)까지 돌려 줘.
```

## 3. 다음에 할 일 (추천 순서)
1. 저장 기능: 토스 저장소 + 테스트용 Mock 저장소 (Play를 멈춰도 나무가 남게)
2. Unity 실제 게임 화면: `web-preview` 디자인을 기준으로 씬과 UI 만들기
3. 토스 연결: SDK 설치 → WebGL 빌드 → 토스 앱 샌드박스 테스트, 콘솔 등록, 광고 그룹 ID 발급

## 4. 아직 정할 것
- habit farm을 "이름만 변경"으로 갈지, 여러 습관을 키우는 "농장 구조"로 바꿀지
