using System;
using MiniGarden.FruitHabit.Domain;

namespace MiniGarden.FruitHabit.Logic
{
    /// 밸런스 수치는 전부 여기. (나중에 ScriptableObject/원격 설정으로 바꾸기 쉬움)
    public static class GrowthRules
    {
        public const int GoalXp = 100;
        public const int BonusXp = 20;
        public const int SunlightBoostMinXp = 50;
        public const int SunlightBoostMaxXp = 80;
        public const int HarvestDecorReward = 100;   // TODO 기획 확정 필요
        // 농장 나무 열매 다시 열리기(2026-12-08 동찬): 그 습관(목표 + 열매)을 달성한 날만 +1, 다 차면 따기
        public const int FarmFruitMax = 3;
        // 밭 하나에 같은 습관 나무 최대 6그루(2026-12-08 동찬). 6그루를 다 채운 밭 = 나중에 등급·레벨이 오르는 조건(레벨 디자인 미정).
        // 아직 미리보기(farmHabits/plotCols)만 반영, FarmLayout은 예전(나무 하나 = 밭 하나).
        public const int FieldMaxTrees = 6;
        // 밭을 다 채우면(2026-12-08 동찬): 축하 + 레벨 +1 + 잠긴 집 하나 해제(이 순서대로) + 팻말에 완성 표시. 자동 열매는 없음(열매는 그 습관을 한 날에만)
        public static readonly string[] LockedHouseOrder = { "treehouse", "beehive", "stone", "silo", "greenhouse", "fruitshop", "mushroom" };

        // 여러 습관: 열매 하나 = 습관 하나 (2026-12-04 동찬 결정). 같은 열매로 두 습관을 동시에 못 키움.
        // 최대 습관 수 = 열매 종류 수 → 나중에 열매를 추가하면 습관도 같이 늘어남.
        // false = 처음부터 최대 수까지 자유롭게 추가 (2026-12-04 동찬 결정). true면 처음 1칸 + 수확마다 1칸.
        public static int MaxHabits => FruitHabit.Domain.FruitTypes.All.Length;
        public const bool HabitSlotsGrowWithHarvest = false;
        public static int HabitSlots(int harvestCount) =>
            HabitSlotsGrowWithHarvest ? Math.Min(MaxHabits, 1 + harvestCount) : MaxHabits;

        // 등록할 수 있는 습관 종류(목표 문구 + 열매) 수 (2026-12-09 동찬): 처음 5가지, 다 차면 레벨 업 전까지 새 습관 금지.
        // 이미 등록한 습관을 다시 심는 건 언제나 가능(같은 습관 6그루로 밭을 채워야 레벨이 오르니까).
        // 레벨 업마다 +1 (Claude가 정한 임시 규칙, 동찬 확인 전).
        public const int HabitKindsStart = 5;
        public const int HabitKindsPerLevel = 1;
        public static int HabitKindLimit(int level) => HabitKindsStart + Math.Max(0, level - 1) * HabitKindsPerLevel;

        // 단계별 하한선: XP와 달성 일수를 "둘 다" 넘어야 진입
        // 2026-12-04 동찬 결정: 수확까지 12일 → 7일(일주일). 캐주얼 게임이라 첫 수확을 빨리 맛보게.
        static readonly int[] MinXp   = { 0, 100, 300, 500, 700 };
        static readonly int[] MinDays = { 0,   1,   3,   5,   7 };

        public static GrowthStage StageFor(int totalXp, int achievedDays)
        {
            var stage = GrowthStage.Seed;
            for (int i = 1; i < MinXp.Length; i++)
                if (totalXp >= MinXp[i] && achievedDays >= MinDays[i]) stage = (GrowthStage)i;
            return stage;
        }
    }
}
