using System;
using System.Collections.Generic;

namespace MiniGarden.FruitHabit.Domain
{
    [Serializable]
    public class GoalData
    {
        public string text;          // 2~20자
        public string presetId;      // 프리셋이면 ID, 직접 입력이면 null
    }

    /// 지금 키우는 나무 1그루. '새 씨앗 심기' = 이 객체를 새로 만드는 것.
    [Serializable]
    public class TreeProgress
    {
        public string treeId;
        public string fruitType;                 // 심을 때 고른 열매 (FruitTypes.All 중 하나)
        public GoalData goal = new GoalData();   // 문구 수정은 goal.text만 바꿈 (진행도 유지)
        public string plantedDate;               // KST "yyyy-MM-dd"
        public int totalXp;
        public GrowthStage stage;
        public int achievedDays;                 // 누적 달성 일수
        public int streak;                       // 연속 달성
        public int streakBeforeWilt;             // 시듦으로 끊기기 직전 스트릭 (영양제 광고로 복구)
        public string rescuedUntilDate;          // 영양제로 메운 마지막 날 (이 날까지는 누락으로 안 봄)
        public WiltingState wilting;
        public string lastAchievedDate;          // 마지막 목표 달성일
        public string lastBonusDate;            // 미니 터치 보너스 받은 날 (하루 1회)
        public string harvestedDate;             // 수확한 날 (농장에 남은 나무만, 키우는 중이면 null)
        public int farmFruits;                   // 농장 나무에 다시 열린 열매 수 (0~FarmFruitMax). 같은 습관을 달성한 날 +1
        public bool completedField;              // 6그루를 다 채운 밭의 나무 → 매일 열매가 저절로 1개씩 열림
    }

    /// 열매 보관함 한 칸 (JsonUtility가 Dictionary를 저장 못 해서 목록으로)
    [Serializable]
    public class FruitStock
    {
        public string fruitType;
        public int count;
    }

    /// 저장소에 통째로 넣는 루트 객체
    [Serializable]
    public class SaveData
    {
        public int schemaVersion = 2;            // 2: 여러 습관(growingTrees)으로 바뀜
        public List<TreeProgress> growingTrees = new List<TreeProgress>(); // 정원에서 키우는 나무들 (수확 후 아직 안 옮긴 나무 포함)
        public string selectedTreeId;            // 화면에서 고른 나무
        public List<TreeProgress> farmTrees = new List<TreeProgress>(); // 수확 후에도 농장에 남는 나무들
        public List<GardenBookEntry> gardenBook = new List<GardenBookEntry>();
        public int decorCurrency;                // 정원 꾸미기 재화
        public List<FruitStock> fruitBag = new List<FruitStock>(); // 농장 나무에서 딴 열매 (동물 먹이·팔기용)
        public int level = 1;                    // 농장 레벨: 밭 하나(같은 습관 6그루)를 다 채울 때마다 +1
        public List<string> unlockedHouses = new List<string>(); // 레벨이 올라 상점에서 살 수 있게 된 집
        public string lastAutoFruitDate;         // 완성된 밭 나무에 자동 열매를 마지막으로 채운 날
        public string lastOpenedDate;            // 시듦 판정용 마지막 접속일
    }
}
