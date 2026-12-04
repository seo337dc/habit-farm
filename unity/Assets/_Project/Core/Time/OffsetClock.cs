using System;

namespace MiniGarden.Core.Time
{
    /// 실제 시간 + 테스트로 넘긴 일수. 디버그 화면의 "하루 넘기기"용.
    public sealed class OffsetClock : IClock
    {
        public int DayOffset;
        public DateTime UtcNow => DateTime.UtcNow.AddDays(DayOffset);
    }
}
