using System;

namespace MiniGarden.Bridge.Ads
{
    public enum RewardAdType
    {
        REWARD_NUTRIENT,        // 시듦 해제 + 스트릭 복구
        REWARD_SUNLIGHT_BOOST,  // +50~80 XP
        REWARD_DECOR_BONUS,     // 꾸미기 재화 보너스
    }

    public enum AdOutcome
    {
        Rewarded,      // userEarnedReward 받음 → 이때만 보상
        Dismissed,     // 끝까지 안 보고 닫음
        Failed,        // 로드/표시 실패
        NotSupported,  // 토스 밖, 구버전 등
    }

    /// 게임 코드는 이것만 앎. 실제 광고는 TossRewardAdService, 에디터/테스트는 MockRewardAdService.
    public interface IRewardAdService
    {
        bool IsReady(RewardAdType type);
        void Preload(RewardAdType type);
        /// 콜백은 반드시 한 번만 호출됨
        void Show(RewardAdType type, Action<AdOutcome> onDone);
    }

    /// 에디터·테스트용. 다음 결과를 직접 정할 수 있음.
    public sealed class MockRewardAdService : IRewardAdService
    {
        public AdOutcome NextOutcome = AdOutcome.Rewarded;
        public int ShowCount { get; private set; }

        public bool IsReady(RewardAdType type) => NextOutcome != AdOutcome.NotSupported;
        public void Preload(RewardAdType type) { }

        public void Show(RewardAdType type, Action<AdOutcome> onDone)
        {
            ShowCount++;
            onDone?.Invoke(NextOutcome);
        }
    }
}
