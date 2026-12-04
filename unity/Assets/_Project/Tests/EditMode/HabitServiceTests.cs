using System;
using MiniGarden.Core.Time;
using MiniGarden.FruitHabit.Domain;
using MiniGarden.FruitHabit.Logic;
using NUnit.Framework;

namespace MiniGarden.Tests
{
    public class HabitServiceTests
    {
        // 2026-01-01 10:00 KST
        static FakeClock ClockAt(int day, int kstHour = 10) =>
            new FakeClock(new DateTime(2026, 1, day, kstHour, 0, 0, DateTimeKind.Utc).AddHours(-9));

        static (HabitService svc, FakeClock clock) NewGame()
        {
            var clock = ClockAt(1);
            var svc = new HabitService(new SaveData(), clock);
            svc.PlantSeed("물 1L 마시기");
            return (svc, clock);
        }

        static void NextDay(FakeClock c) => c.UtcNow = c.UtcNow.AddDays(1);

        [Test] public void KstDayFlipsAtMidnightKst()
        {
            var c = new FakeClock(new DateTime(2026, 1, 1, 14, 59, 0, DateTimeKind.Utc)); // 23:59 KST
            Assert.AreEqual("2026-01-01", Kst.TodayKey(c));
            c.UtcNow = c.UtcNow.AddMinutes(1);                                             // 00:00 KST
            Assert.AreEqual("2026-01-02", Kst.TodayKey(c));
        }

        [Test] public void GoalLengthMustBe2To20()
        {
            Assert.IsFalse(HabitService.IsValidGoal("a"));
            Assert.IsTrue(HabitService.IsValidGoal("ab"));
            Assert.IsFalse(HabitService.IsValidGoal(new string('x', 21)));
        }

        [Test] public void AchieveOncePerDay()
        {
            var (svc, _) = NewGame();
            Assert.AreEqual(ActionResult.Ok, svc.AchieveToday());
            Assert.AreEqual(ActionResult.AlreadyDoneToday, svc.AchieveToday());
            Assert.AreEqual(100, svc.Data.currentTree.totalXp);
            Assert.AreEqual(GrowthStage.Sprout, svc.Data.currentTree.stage);
        }

        [Test] public void BonusNeedsAchievementFirst_AndOncePerDay()
        {
            var (svc, _) = NewGame();
            Assert.AreEqual(ActionResult.NotAchievedToday, svc.ClaimTouchBonus());
            svc.AchieveToday();
            Assert.AreEqual(ActionResult.Ok, svc.ClaimTouchBonus());
            Assert.AreEqual(ActionResult.AlreadyDoneToday, svc.ClaimTouchBonus());
            Assert.AreEqual(120, svc.Data.currentTree.totalXp);
        }

        [Test] public void StreakCountsConsecutiveDays()
        {
            var (svc, clock) = NewGame();
            for (int i = 0; i < 3; i++) { svc.AchieveToday(); NextDay(clock); }
            Assert.AreEqual(3, svc.Data.currentTree.streak);
        }

        [Test] public void OneMissedDay_Warning_KeepsXp()
        {
            var (svc, clock) = NewGame();
            svc.AchieveToday();
            NextDay(clock); NextDay(clock);   // 하루 건너뜀
            svc.RefreshDailyState();
            var t = svc.Data.currentTree;
            Assert.AreEqual(WiltingState.WiltingWarning, t.wilting);
            Assert.AreEqual(0, t.streak);
            Assert.AreEqual(100, t.totalXp);
        }

        [Test] public void TwoMissedDays_Severe_KeepsXp()
        {
            var (svc, clock) = NewGame();
            svc.AchieveToday();
            NextDay(clock); NextDay(clock); NextDay(clock);
            svc.RefreshDailyState();
            Assert.AreEqual(WiltingState.SevereWilting, svc.Data.currentTree.wilting);
            Assert.AreEqual(100, svc.Data.currentTree.totalXp);
        }

        [Test] public void AchievingClearsWilting_StreakRestartsAt1()
        {
            var (svc, clock) = NewGame();
            svc.AchieveToday();
            NextDay(clock); NextDay(clock); NextDay(clock);
            svc.AchieveToday();
            Assert.AreEqual(WiltingState.Healthy, svc.Data.currentTree.wilting);
            Assert.AreEqual(1, svc.Data.currentTree.streak);
        }

        [Test] public void MaxXpEveryDay_StillNeeds12DaysToHarvest()
        {
            var (svc, clock) = NewGame();
            for (int d = 1; d <= 11; d++) { NextDay(clock); svc.AchieveToday(); svc.ClaimTouchBonus(); }
            Assert.AreEqual(1320, svc.Data.currentTree.totalXp);           // XP는 충분
            Assert.AreEqual(GrowthStage.Blossom, svc.Data.currentTree.stage); // 일수가 부족
            NextDay(clock); svc.AchieveToday();
            Assert.AreEqual(GrowthStage.HarvestReady, svc.Data.currentTree.stage);
        }

        [Test] public void BaseXpOnly_HarvestOnDay13()
        {
            // 100 XP/일이면 1,260 XP는 13일째. (일수 조건 12일보다 XP가 늦음)
            var (svc, clock) = NewGame();
            for (int d = 1; d <= 12; d++) { NextDay(clock); svc.AchieveToday(); }
            Assert.AreEqual(GrowthStage.Blossom, svc.Data.currentTree.stage);
            NextDay(clock); svc.AchieveToday();
            Assert.AreEqual(GrowthStage.HarvestReady, svc.Data.currentTree.stage);
        }

        [Test] public void Harvest_WritesBook_KeepsTreeWithoutFruit()
        {
            var (svc, clock) = NewGame();
            Assert.AreEqual(ActionResult.NotReady, svc.Harvest(out _));
            for (int d = 1; d <= 13; d++) { NextDay(clock); svc.AchieveToday(); }
            Assert.AreEqual(ActionResult.Ok, svc.Harvest(out var e));
            Assert.AreEqual(13, e.achievedDays);
            Assert.AreEqual(1, svc.Data.gardenBook.Count);
            Assert.IsNotNull(svc.Data.currentTree);                 // 나무는 정원에 남음
            Assert.IsNotNull(svc.Data.currentTree.harvestedDate);   // 열매만 딴 상태
            Assert.AreEqual(ActionResult.Harvested, svc.Harvest(out _));
            Assert.AreEqual(GrowthRules.HarvestDecorReward, svc.Data.decorCurrency);
        }

        [Test] public void Harvest_KeepsTreeOnFarm_AndAllowsNewSeed()
        {
            var (svc, clock) = NewGame();
            for (int d = 1; d <= 12; d++) { NextDay(clock); svc.AchieveToday(); svc.ClaimTouchBonus(); }
            Assert.AreEqual(ActionResult.Ok, svc.Harvest(out _));
            Assert.AreEqual(0, svc.Data.farmTrees.Count);
            NextDay(clock);
            Assert.AreEqual(ActionResult.Harvested, svc.AchieveToday());           // 수확한 나무는 더 안 자람
            svc.RefreshDailyState();
            Assert.AreEqual(WiltingState.Healthy, svc.Data.currentTree.wilting);   // 시들지도 않음
            Assert.AreEqual(ActionResult.Ok, svc.SowNewSeed());
            Assert.IsNull(svc.Data.currentTree);
            Assert.AreEqual(1, svc.Data.farmTrees.Count);
            var kept = svc.Data.farmTrees[0];
            Assert.AreEqual(GrowthStage.HarvestReady, kept.stage);
            Assert.IsNotNull(kept.harvestedDate);
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("영단어 10개 외우기", FruitTypes.Grape));
            Assert.AreEqual(1, svc.Data.farmTrees.Count);
            Assert.AreEqual(GrowthStage.Seed, svc.Data.currentTree.stage);
        }

        [Test] public void ChosenFruitIsKept_AndRecordedOnHarvest()
        {
            var clock = ClockAt(1);
            var svc = new HabitService(new SaveData(), clock);
            Assert.AreEqual(ActionResult.InvalidFruit, svc.PlantSeed("독서 15분", "banana"));
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("독서 15분", FruitTypes.Plum));
            Assert.AreEqual(FruitTypes.Plum, svc.Data.currentTree.fruitType);
            for (int d = 1; d <= 13; d++) { NextDay(clock); svc.AchieveToday(); }
            svc.Harvest(out var e);
            Assert.AreEqual(FruitTypes.Plum, e.fruitType);
        }

        [Test] public void EditGoalKeepsProgress()
        {
            var (svc, _) = NewGame();
            svc.AchieveToday();
            svc.EditGoalText("영단어 10개");
            Assert.AreEqual(100, svc.Data.currentTree.totalXp);
            Assert.AreEqual("영단어 10개", svc.Data.currentTree.goal.text);
        }

        [Test] public void SunlightBoostClampedTo50_80()
        {
            var (svc, _) = NewGame();
            svc.ApplySunlightBoost(999);
            Assert.AreEqual(80, svc.Data.currentTree.totalXp);
        }
    }
}
