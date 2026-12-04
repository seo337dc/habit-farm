# fruit habit (mini-garden) — 1단계: 폴더 구조

```
Assets/_Project/
├─ Core/                      # 게임 공통 (다른 미니게임도 재사용)
│  ├─ Time/                   # IClock, KstClock (3단계)
│  ├─ Save/                   # ISaveStore, JSON 직렬화 (4단계)
│  └─ Events/                 # 간단한 이벤트 버스
├─ FruitHabit/                # 이 게임 전용
│  ├─ Domain/                 # ← 이번 단계: 순수 데이터 모델
│  ├─ Logic/                  # 스트릭/시듦/XP 계산 (3단계, Unity 의존 없음)
│  └─ Presentation/           # MonoBehaviour, 씬 연결 (나중)
├─ Bridge/                    # 토스 ↔ Unity 통신 (4단계)
│  ├─ Ads/RewardAds.cs        # RewardAdType, IRewardAdService, Mock (3단계)
│  ├─ Toss/TossRewardAdService.cs  # 토스 공식 Unity SDK(AIT) 사용
│  └─ Storage/ (TossSaveStore, MockSaveStore)  (다음)
├─ UI/                        # 화면, 팝업 (나중)
├─ Plugins/WebGL/            # 광고는 공식 SDK가 처리 → 자체 .jslib는 필요할 때만
└─ Tests/EditMode/            # Logic 단위 테스트
```

원칙
- `Domain`, `Logic`은 UnityEngine 없이도 컴파일되게 → 에디터 테스트 쉬움.
- 게임별 폴더(FruitHabit) 옆에 나중에 다른 미니게임 폴더를 추가하는 방식으로 mini-garden 확장.
- 날짜는 `DateTime` 대신 `"yyyy-MM-dd"`(KST) 문자열로 저장. Unity `JsonUtility`가 DateTime/Dictionary를 저장 못 하기 때문.
