using System;

namespace MiniGarden.Core.Time
{
    public interface IClock
    {
        DateTime UtcNow { get; }
    }

    public sealed class SystemClock : IClock
    {
        public DateTime UtcNow => DateTime.UtcNow;
    }

    /// 테스트용: 시간을 직접 정함
    public sealed class FakeClock : IClock
    {
        public DateTime UtcNow { get; set; }
        public FakeClock(DateTime utcNow) { UtcNow = utcNow; }
    }
}
