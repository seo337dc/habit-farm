namespace MiniGarden.FruitHabit.Domain
{
    public enum GrowthStage
    {
        Seed = 0,          // 0 XP (단계 기준은 GrowthRules: XP와 일수 둘 다)
        Sprout = 1,        // 100 XP · 1일
        YoungTree = 2,     // 300 XP · 3일
        Blossom = 3,       // 500 XP · 5일
        HarvestReady = 4,  // 700 XP · 7일
    }
}
