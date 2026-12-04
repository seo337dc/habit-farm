namespace MiniGarden.FruitHabit.Domain
{
    public enum WiltingState
    {
        Healthy = 0,
        WiltingWarning = 1,  // 1일 누락: 스트릭 0, XP·단계 유지
        SevereWilting = 2,   // 2일+ 연속 누락: 구제(광고) 기회
    }
}
