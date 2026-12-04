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
