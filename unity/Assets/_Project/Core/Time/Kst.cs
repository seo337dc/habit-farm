using System;
using System.Globalization;

namespace MiniGarden.Core.Time
{
    /// KST(Asia/Seoul) 날짜 계산.
    /// WebGL에서는 TimeZoneInfo 데이터가 없을 수 있어 고정 +9시간을 씀 (한국은 서머타임 없음).
    public static class Kst
    {
        static readonly TimeSpan Offset = TimeSpan.FromHours(9);
        const string Format = "yyyy-MM-dd";

        public static DateTime Today(IClock clock) => (clock.UtcNow + Offset).Date;

        public static string TodayKey(IClock clock) => ToKey(Today(clock));

        public static string ToKey(DateTime date) => date.ToString(Format, CultureInfo.InvariantCulture);

        public static DateTime FromKey(string key) =>
            DateTime.ParseExact(key, Format, CultureInfo.InvariantCulture);

        /// to - from (일). 둘 다 "yyyy-MM-dd"
        public static int DaysBetween(string fromKey, string toKey) =>
            (int)(FromKey(toKey) - FromKey(fromKey)).TotalDays;
    }
}
