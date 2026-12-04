# fruit habit 실행해 보기 (Unity 에디터)

## 1. Unity 설치 (처음 한 번)
1. Unity Hub 설치: https://unity.com/download
2. Unity Hub → Installs → Install Editor → **Unity 6 LTS** (6000.0.x) 선택
   - 모듈에서 **WebGL Build Support** 체크 (나중에 토스용 빌드에 필요)

## 2. 프로젝트 만들기
1. Unity Hub → Projects → **New project**
2. 템플릿 **Universal 2D** (또는 2D Core) 선택, 이름 `fruit-habit` → Create
3. 프로젝트 파일에서 `fruit-habit-unity.zip` 내려받아 압축 풀기
4. 압축 안의 `Assets/_Project` 폴더를 새 Unity 프로젝트의 `Assets` 폴더 안에 넣기
   (탐색기/Finder로 복사해도 되고, Unity Project 창에 끌어다 놓아도 됨)
5. Unity로 돌아오면 자동으로 컴파일됨. 아래 Console 창에 빨간 에러가 없으면 성공

## 3. 실행
1. 기본으로 열려 있는 씬(`SampleScene`) 그대로 상단 **▶ Play** 클릭
2. Game 화면에 테스트 패널이 자동으로 뜸
3. 해볼 것:
   - 씨앗 심기 → 오늘 목표 달성 → 미니 터치 보너스 → 하루 넘기기 반복 (단계/XP/스트릭 변화)
   - 달성하지 않고 "하루 넘기기" 2번 → 시듦 주의, 3번 이상 → 심각한 시듦
   - 시든 상태에서 "영양제 광고" → 시듦 해제 + 스트릭 복구
   - "다음 광고: 중간에 닫음" 고른 뒤 영양제 광고 → 보상 없음
   - 12일 이상 달성하면 "수확하기" 버튼
4. ▶ 다시 누르면 종료. **저장 기능 전이라 종료하면 처음부터** 시작함
5. 세로 화면으로 보려면 Game 창 상단 해상도 메뉴에서 1080x1920 등 세로 비율 추가

## 4. (선택) 자동 테스트 돌리기
1. Window → General → **Test Runner**
2. EditMode 탭 → **Run All** → 22개 모두 초록색이면 정상
   (Test Framework 패키지는 새 프로젝트에 기본 포함)

## 참고
- 테스트 패널은 임시 화면이에요. 실제 UI는 나중에 따로 만들고, 이 패널은 그때 지워요.
- 광고는 가짜(Mock)예요. 진짜 토스 광고는 WebGL 빌드 후 토스 앱에서만 보여요.
