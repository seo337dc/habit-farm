using System;

namespace MiniGarden.FruitHabit.Domain
{
    /// 수확한 나무 1그루의 도감 기록
    [Serializable]
    public class GardenBookEntry
    {
        public string goalText;      // 목표명
        public int achievedDays;     // 달성 일수
        public string fruitType;     // 열매 종류 ID (예: "apple")
        public string plantedDate;   // KST "yyyy-MM-dd"
        public string harvestDate;   // KST "yyyy-MM-dd"
    }
}
