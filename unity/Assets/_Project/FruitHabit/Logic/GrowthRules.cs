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

        // 여러 습관: 동시에 정원에 둘 수 있는 나무 최대 5그루.
        // true면 처음 1칸, 수확할 때마다 1칸씩 늘어남 (2026-12-04 결정, 동찬 확인 대기)
        public const int MaxHabits = 5;
        public const bool HabitSlotsGrowWithHarvest = true;
        public static int HabitSlots(int harvestCount) =>
            HabitSlotsGrowWithHarvest ? Math.Min(MaxHabits, 1 + harvestCount) : MaxHabits;

        // 단계별 하한선: XP와 달성 일수를 "둘 다" 넘어야 진입
        static readonly int[] MinXp   = { 0, 100, 360, 810, 1260 };
        static readonly int[] MinDays = { 0,   1,   4,   8,   12 };

        public static GrowthStage StageFor(int totalXp, int achievedDays)
        {
            var stage = GrowthStage.Seed;
            for (int i = 1; i < MinXp.Length; i++)
                if (totalXp >= MinXp[i] && achievedDays >= MinDays[i]) stage = (GrowthStage)i;
            return stage;
        }
    }
}
