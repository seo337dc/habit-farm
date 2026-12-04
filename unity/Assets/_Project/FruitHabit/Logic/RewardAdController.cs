using System;
using MiniGarden.Bridge.Ads;
using MiniGarden.FruitHabit.Domain;

namespace MiniGarden.FruitHabit.Logic
{
    public enum RewardRequestResult { Granted, NotEligible, AdNotCompleted, AdUnavailable, Busy }

    /// 광고 보기 → 보상 적용을 한 곳에서. UI는 Request만 부르면 됨.
    public sealed class RewardAdController
    {
        readonly HabitService habit;
        readonly IRewardAdService ads;
        readonly Func<int> rollSunlightXp;
        bool showing;

        public int DecorBonusAmount = 30;   // TODO 기획 확정

        public RewardAdController(HabitService habit, IRewardAdService ads, Func<int> rollSunlightXp = null)
        {
            this.habit = habit;
            this.ads = ads;
            var rng = new Random();
            this.rollSunlightXp = rollSunlightXp ??
                (() => rng.Next(GrowthRules.SunlightBoostMinXp, GrowthRules.SunlightBoostMaxXp + 1));
        }

        /// 버튼을 보여줄지 판단용
        public bool IsEligible(RewardAdType type)
        {
            switch (type)
            {
                case RewardAdType.REWARD_NUTRIENT: return habit.CanUseNutrient();
                case RewardAdType.REWARD_SUNLIGHT_BOOST: return habit.Data.currentTree != null;
                default: return true;
            }
        }

        public void Request(RewardAdType type, Action<RewardRequestResult> onDone)
        {
            if (showing) { onDone?.Invoke(RewardRequestResult.Busy); return; }
            if (!IsEligible(type)) { onDone?.Invoke(RewardRequestResult.NotEligible); return; }

            showing = true;
            ads.Show(type, outcome =>
            {
                showing = false;
                ads.Preload(type);   // 다음 광고 미리 로드 (토스: 닫힌 뒤 다시 load 필요)
                if (outcome == AdOutcome.Rewarded && IsEligible(type))
                {
                    Apply(type);
                    onDone?.Invoke(RewardRequestResult.Granted);
                }
                else if (outcome == AdOutcome.Rewarded) onDone?.Invoke(RewardRequestResult.NotEligible);
                else if (outcome == AdOutcome.Dismissed) onDone?.Invoke(RewardRequestResult.AdNotCompleted);
                else onDone?.Invoke(RewardRequestResult.AdUnavailable);
            });
        }

        void Apply(RewardAdType type)
        {
            switch (type)
            {
                case RewardAdType.REWARD_NUTRIENT: habit.ApplyNutrient(); break;
                case RewardAdType.REWARD_SUNLIGHT_BOOST: habit.ApplySunlightBoost(rollSunlightXp()); break;
                case RewardAdType.REWARD_DECOR_BONUS: habit.ApplyDecorBonus(DecorBonusAmount); break;
            }
        }
    }
}
