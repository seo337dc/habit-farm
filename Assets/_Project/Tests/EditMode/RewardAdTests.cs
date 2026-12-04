using System;
using MiniGarden.Bridge.Ads;
using MiniGarden.Core.Time;
using MiniGarden.FruitHabit.Domain;
using MiniGarden.FruitHabit.Logic;
using NUnit.Framework;

namespace MiniGarden.Tests
{
    public class RewardAdTests
    {
        FakeClock clock;
        HabitService habit;
        MockRewardAdService ads;
        RewardAdController ctl;

        [SetUp] public void Setup()
        {
            clock = new FakeClock(new DateTime(2026, 1, 1, 1, 0, 0, DateTimeKind.Utc)); // 10:00 KST
            habit = new HabitService(new SaveData(), clock);
            habit.PlantSeed("30분 걷기");
            ads = new MockRewardAdService();
            ctl = new RewardAdController(habit, ads, () => 65);
        }

        void Days(int n) => clock.UtcNow = clock.UtcNow.AddDays(n);
        TreeProgress Tree => habit.Data.currentTree;

        RewardRequestResult Request(RewardAdType t)
        {
            RewardRequestResult r = default;
            ctl.Request(t, x => r = x);
            return r;
        }

        void BuildStreak(int n) { for (int i = 0; i < n; i++) { Days(1); habit.AchieveToday(); } }

        [Test] public void Healthy_NutrientNotOffered_NoAdShown()
        {
            BuildStreak(2);
            Assert.AreEqual(RewardRequestResult.NotEligible, Request(RewardAdType.REWARD_NUTRIENT));
            Assert.AreEqual(0, ads.ShowCount);
        }

        [Test] public void Warning_WatchAd_RecoversStreak_ThenContinues()
        {
            BuildStreak(5);                 // 스트릭 5
            Days(2);                        // 하루 빠짐
            habit.RefreshDailyState();
            Assert.AreEqual(WiltingState.WiltingWarning, Tree.wilting);
            Assert.AreEqual(0, Tree.streak);

            Assert.AreEqual(RewardRequestResult.Granted, Request(RewardAdType.REWARD_NUTRIENT));
            Assert.AreEqual(WiltingState.Healthy, Tree.wilting);
            Assert.AreEqual(5, Tree.streak);

            habit.AchieveToday();           // 오늘 달성하면 이어짐
            Assert.AreEqual(6, Tree.streak);
        }

        [Test] public void Severe_WatchAd_RecoversStreak()
        {
            BuildStreak(4);
            Days(4);                        // 3일 빠짐
            habit.RefreshDailyState();
            Assert.AreEqual(WiltingState.SevereWilting, Tree.wilting);
            Assert.AreEqual(RewardRequestResult.Granted, Request(RewardAdType.REWARD_NUTRIENT));
            Assert.AreEqual(4, Tree.streak);
            Assert.AreEqual(400, Tree.totalXp);   // XP는 원래 안 깎였고 그대로
        }

        [Test] public void Rescued_ThenMissAgainTomorrow_WiltsAgain()
        {
            BuildStreak(3);
            Days(2); habit.RefreshDailyState();
            Request(RewardAdType.REWARD_NUTRIENT);
            Days(1); habit.RefreshDailyState();   // 구제한 날 목표를 안 하고 넘어감 → 다시 시듦
            Assert.AreEqual(WiltingState.WiltingWarning, Tree.wilting);
            Assert.AreEqual(0, Tree.streak);
        }

        [Test] public void AdClosedEarly_NoReward_StaysWilted()
        {
            BuildStreak(3);
            Days(2); habit.RefreshDailyState();
            ads.NextOutcome = AdOutcome.Dismissed;
            Assert.AreEqual(RewardRequestResult.AdNotCompleted, Request(RewardAdType.REWARD_NUTRIENT));
            Assert.AreEqual(WiltingState.WiltingWarning, Tree.wilting);
            Assert.AreEqual(0, Tree.streak);
        }

        [Test] public void AdFailed_NoReward()
        {
            BuildStreak(3);
            Days(2); habit.RefreshDailyState();
            ads.NextOutcome = AdOutcome.Failed;
            Assert.AreEqual(RewardRequestResult.AdUnavailable, Request(RewardAdType.REWARD_NUTRIENT));
            Assert.AreEqual(WiltingState.WiltingWarning, Tree.wilting);
        }

        [Test] public void NutrientOnlyOncePerWilt()
        {
            BuildStreak(3);
            Days(2); habit.RefreshDailyState();
            Request(RewardAdType.REWARD_NUTRIENT);
            Assert.AreEqual(RewardRequestResult.NotEligible, Request(RewardAdType.REWARD_NUTRIENT));
            Assert.AreEqual(1, ads.ShowCount);
        }

        [Test] public void SunlightBoost_AddsRolledXp()
        {
            Assert.AreEqual(RewardRequestResult.Granted, Request(RewardAdType.REWARD_SUNLIGHT_BOOST));
            Assert.AreEqual(65, Tree.totalXp);
        }
    }
}
