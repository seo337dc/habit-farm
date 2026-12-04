using System;

namespace MiniGarden.FruitHabit.Domain
{
    /// 씨앗을 심을 때 고르는 열매 종류. ID는 저장값이라 바꾸지 말 것.
    public static class FruitTypes
    {
        public const string Apple = "apple";     // 사과
        public const string Peach = "peach";     // 복숭아
        public const string Tangerine = "tangerine"; // 귤
        public const string Plum = "plum";       // 자두
        public const string Lemon = "lemon";     // 레몬

        public static readonly string[] All = { Apple, Peach, Tangerine, Plum, Lemon };

        public static bool IsValid(string id) => Array.IndexOf(All, id) >= 0;
    }
}
