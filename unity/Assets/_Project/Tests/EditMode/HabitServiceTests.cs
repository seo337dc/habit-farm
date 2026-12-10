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
        internal static FakeClock ClockAtDay(int day) => ClockAt(day);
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
            Assert.AreEqual(100, svc.Current.totalXp);
            Assert.AreEqual(GrowthStage.Sprout, svc.Current.stage);
        }

        [Test] public void BonusNeedsAchievementFirst_AndOncePerDay()
        {
            var (svc, _) = NewGame();
            Assert.AreEqual(ActionResult.NotAchievedToday, svc.ClaimTouchBonus());
            svc.AchieveToday();
            Assert.AreEqual(ActionResult.Ok, svc.ClaimTouchBonus());
            Assert.AreEqual(ActionResult.AlreadyDoneToday, svc.ClaimTouchBonus());
            Assert.AreEqual(120, svc.Current.totalXp);
        }

        [Test] public void StreakCountsConsecutiveDays()
        {
            var (svc, clock) = NewGame();
            for (int i = 0; i < 3; i++) { svc.AchieveToday(); NextDay(clock); }
            Assert.AreEqual(3, svc.Current.streak);
        }

        [Test] public void OneMissedDay_Warning_KeepsXp()
        {
            var (svc, clock) = NewGame();
            svc.AchieveToday();
            NextDay(clock); NextDay(clock);   // 하루 건너뜀
            svc.RefreshDailyState();
            var t = svc.Current;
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
            Assert.AreEqual(WiltingState.SevereWilting, svc.Current.wilting);
            Assert.AreEqual(100, svc.Current.totalXp);
        }

        [Test] public void AchievingClearsWilting_StreakRestartsAt1()
        {
            var (svc, clock) = NewGame();
            svc.AchieveToday();
            NextDay(clock); NextDay(clock); NextDay(clock);
            svc.AchieveToday();
            Assert.AreEqual(WiltingState.Healthy, svc.Current.wilting);
            Assert.AreEqual(1, svc.Current.streak);
        }

        [Test] public void MaxXpEveryDay_StillNeeds7DaysToHarvest()
        {
            var (svc, clock) = NewGame();
            for (int d = 1; d <= 6; d++) { NextDay(clock); svc.AchieveToday(); svc.ClaimTouchBonus(); }
            Assert.AreEqual(720, svc.Current.totalXp);           // XP는 충분
            Assert.AreEqual(GrowthStage.Blossom, svc.Current.stage); // 일수가 부족
            NextDay(clock); svc.AchieveToday();
            Assert.AreEqual(GrowthStage.HarvestReady, svc.Current.stage);
        }

        [Test] public void BaseXpOnly_HarvestOnDay7()
        {
            // 물 주기 없이 100 XP/일만 받아도 7일째에 700 XP + 7일 → 수확 가능.
            var (svc, clock) = NewGame();
            for (int d = 1; d <= 6; d++) { NextDay(clock); svc.AchieveToday(); }
            Assert.AreEqual(GrowthStage.Blossom, svc.Current.stage);
            NextDay(clock); svc.AchieveToday();
            Assert.AreEqual(GrowthStage.HarvestReady, svc.Current.stage);
        }

        [Test] public void Harvest_WritesBook_KeepsTreeWithoutFruit()
        {
            var (svc, clock) = NewGame();
            Assert.AreEqual(ActionResult.NotReady, svc.Harvest(out _));
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); }
            Assert.AreEqual(ActionResult.Ok, svc.Harvest(out var e));
            Assert.AreEqual(7, e.achievedDays);
            Assert.AreEqual(1, svc.Data.gardenBook.Count);
            Assert.IsNotNull(svc.Current);                 // 나무는 정원에 남음
            Assert.IsNotNull(svc.Current.harvestedDate);   // 열매만 딴 상태
            Assert.AreEqual(ActionResult.Harvested, svc.Harvest(out _));
            Assert.AreEqual(GrowthRules.HarvestDecorReward, svc.Data.decorCurrency);
        }

        [Test] public void Harvest_KeepsTreeOnFarm_AndAllowsNewSeed()
        {
            var (svc, clock) = NewGame();
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); svc.ClaimTouchBonus(); }
            Assert.AreEqual(ActionResult.Ok, svc.Harvest(out _));
            Assert.AreEqual(0, svc.Data.farmTrees.Count);
            NextDay(clock);
            Assert.AreEqual(ActionResult.Harvested, svc.AchieveToday());           // 수확한 나무는 더 안 자람
            svc.RefreshDailyState();
            Assert.AreEqual(WiltingState.Healthy, svc.Current.wilting);   // 시들지도 않음
            Assert.AreEqual(ActionResult.Ok, svc.SowNewSeed());
            Assert.IsNull(svc.Current);
            Assert.AreEqual(1, svc.Data.farmTrees.Count);
            var kept = svc.Data.farmTrees[0];
            Assert.AreEqual(GrowthStage.HarvestReady, kept.stage);
            Assert.IsNotNull(kept.harvestedDate);
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("영단어 10개 외우기", FruitTypes.Grape));
            Assert.AreEqual(1, svc.Data.farmTrees.Count);
            Assert.AreEqual(GrowthStage.Seed, svc.Current.stage);
        }

        [Test] public void FarmTree_RegrowsFruit_OnlyWhenSameHabitAchieved()
        {
            var (svc, clock) = NewGame();                       // 물 1L 마시기 · 기본 열매
            var fruit = svc.Current.fruitType;
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); }
            svc.Harvest(out _); svc.SowNewSeed();
            var old = svc.Data.farmTrees[0];
            Assert.AreEqual(0, old.farmFruits);
            svc.PlantSeed("영단어 10개 외우기", FruitTypes.Grape);   // 다른 습관
            NextDay(clock); svc.AchieveToday();
            Assert.AreEqual(0, old.farmFruits);                 // 다른 습관을 해도 안 열림
            svc.PlantSeed("물 1L 마시기", fruit);                  // 같은 습관 다시 심기
            Assert.AreEqual(ActionResult.NotReady, svc.PickFarmFruits(old.treeId, out _));
            for (int d = 1; d <= 4; d++) { svc.AchieveToday(); NextDay(clock); }
            Assert.AreEqual(GrowthRules.FarmFruitMax, old.farmFruits); // 하루 1개, 3개까지
            Assert.AreEqual(ActionResult.Ok, svc.PickFarmFruits(old.treeId, out var n));
            Assert.AreEqual(3, n);
            Assert.AreEqual(0, old.farmFruits);
            Assert.AreEqual(3, svc.FruitCount(fruit));
        }

        [Test] public void SixTreeField_LevelsUp_UnlocksHouse_NoAutoFruits()
        {
            var (svc, clock) = NewGame();
            var fruit = svc.Current.fruitType;
            for (int k = 0; k < 6; k++)
            {
                if (k > 0) svc.PlantSeed("물 1L 마시기", fruit);
                for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); }
                Assert.AreEqual(ActionResult.Ok, svc.Harvest(out _));
                if (k < 5) { Assert.IsNull(svc.LastFieldUnlock); svc.SowNewSeed(); }
            }
            Assert.AreEqual("treehouse", svc.LastFieldUnlock);   // 6그루째 수확 → 밭 완성
            Assert.AreEqual(2, svc.Data.level);
            svc.SowNewSeed();
            Assert.IsTrue(svc.Data.farmTrees.TrueForAll(t => t.completedField));
            var first = svc.Data.farmTrees[0];
            Assert.AreEqual(ActionResult.Ok, svc.PickFarmFruits(first.treeId, out _)); // 같은 습관을 하며 이미 3개 열림
            Assert.AreEqual(0, first.farmFruits);
            NextDay(clock); NextDay(clock); svc.RefreshDailyState();
            Assert.AreEqual(0, first.farmFruits);               // 완성된 밭도 습관을 안 하면 안 열림
        }

        [Test] public void ChosenFruitIsKept_AndRecordedOnHarvest()
        {
            var clock = ClockAt(1);
            var svc = new HabitService(new SaveData(), clock);
            Assert.AreEqual(ActionResult.InvalidFruit, svc.PlantSeed("독서 15분", "banana"));
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("독서 15분", FruitTypes.Plum));
            Assert.AreEqual(FruitTypes.Plum, svc.Current.fruitType);
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); }
            svc.Harvest(out var e);
            Assert.AreEqual(FruitTypes.Plum, e.fruitType);
        }

        [Test] public void EditGoalKeepsProgress()
        {
            var (svc, _) = NewGame();
            svc.AchieveToday();
            svc.EditGoalText("영단어 10개");
            Assert.AreEqual(100, svc.Current.totalXp);
            Assert.AreEqual("영단어 10개", svc.Current.goal.text);
        }

        [Test] public void NewHabit_IsAdded_NotReplaced_UpTo5()
        {
            var (svc, clock) = NewGame();                                          // 사과
            var first = svc.Current.treeId;
            Assert.AreEqual(GrowthRules.MaxHabits, svc.HabitSlots);                // 처음부터 5칸
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("영단어 10개", FruitTypes.Grape));
            Assert.AreEqual(2, svc.Data.growingTrees.Count);                       // 교체가 아니라 추가
            Assert.AreEqual("영단어 10개", svc.Current.goal.text);                   // 새 나무가 선택됨
            svc.PlantSeed("30분 걷기", FruitTypes.Plum);
            svc.PlantSeed("독서 15분", FruitTypes.Peach);
            svc.PlantSeed("스트레칭", FruitTypes.Tangerine);
            Assert.AreEqual(5, svc.Data.growingTrees.Count);
            Assert.AreEqual(ActionResult.NoSlot, svc.PlantSeed("일기 쓰기", FruitTypes.Apple)); // 최대 5개
            Assert.IsTrue(svc.Select(first));
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); svc.ClaimTouchBonus(); }
            svc.Harvest(out _);
            Assert.AreEqual(ActionResult.NoSlot, svc.PlantSeed("일기 쓰기", FruitTypes.Apple)); // 수확한 나무도 칸 차지
            Assert.AreEqual(ActionResult.Ok, svc.SowNewSeed());                     // 농장으로 옮기면 칸이 빔
            Assert.AreEqual(ActionResult.HabitKindLimit, svc.PlantSeed("일기 쓰기", FruitTypes.Apple)); // 6번째 새 습관은 레벨 업 전까지 금지
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("물 1L 마시기", FruitTypes.Apple));        // 같은 습관 다시 심기는 됨
        }

        [Test] public void NewHabitKinds_Limit5_UntilLevelUp()
        {
            var (svc, clock) = NewGame();                                          // 물 1L 마시기 + 사과
            svc.PlantSeed("영단어 10개", FruitTypes.Grape);
            svc.PlantSeed("30분 걷기", FruitTypes.Plum);
            svc.PlantSeed("독서 15분", FruitTypes.Peach);
            svc.PlantSeed("스트레칭", FruitTypes.Tangerine);
            Assert.AreEqual(5, svc.HabitKindCount);
            Assert.IsFalse(svc.CanRegisterNewHabit);
            // 사과 나무를 수확해 농장으로 옮겨도 등록한 습관 종류는 그대로 5
            var apple = svc.Data.growingTrees.Find(t => t.fruitType == FruitTypes.Apple).treeId;
            svc.Select(apple);
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); }
            svc.Harvest(out _); svc.SowNewSeed();
            Assert.AreEqual(5, svc.HabitKindCount);
            Assert.AreEqual(ActionResult.HabitKindLimit, svc.PlantSeed("일기 쓰기", FruitTypes.Apple));
            // 레벨 업하면 새 습관 하나 더
            svc.Data.level = 2;
            Assert.AreEqual(6, svc.HabitKindLimit);
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("일기 쓰기", FruitTypes.Apple));
            Assert.AreEqual(6, svc.HabitKindCount);
        }

        [Test] public void EditGoal_HarvestedOrNewKindOverLimit_Blocked()
        {
            var (svc, clock) = NewGame();                                          // 물 1L 마시기 + 사과
            svc.PlantSeed("영단어 10개", FruitTypes.Grape);
            svc.PlantSeed("30분 걷기", FruitTypes.Plum);
            svc.PlantSeed("독서 15분", FruitTypes.Peach);
            svc.PlantSeed("스트레칭", FruitTypes.Tangerine);                      // 지금 고른 나무 = 귤
            Assert.AreEqual(ActionResult.Ok, svc.EditGoalText("일기 쓰기"));        // 혼자 쓰는 문구 바꾸기는 종류 수 그대로 → 됨
            Assert.AreEqual(5, svc.HabitKindCount);
            // 사과 나무를 수확해 농장으로 옮긴 뒤 같은 습관을 다시 심으면, 그 나무 문구를 바꾸면 종류가 6이 됨 → 막음
            var apple = svc.Data.growingTrees.Find(t => t.fruitType == FruitTypes.Apple).treeId;
            svc.Select(apple);
            for (int d = 1; d <= 7; d++) { NextDay(clock); svc.AchieveToday(); }
            Assert.AreEqual(ActionResult.Ok, svc.Harvest(out _));
            Assert.AreEqual(ActionResult.Harvested, svc.EditGoalText("새 문구"));  // 수확한 나무는 못 바꿈
            svc.SowNewSeed();
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("물 1L 마시기", FruitTypes.Apple));
            Assert.AreEqual(ActionResult.HabitKindLimit, svc.EditGoalText("명상 5분"));
            Assert.AreEqual(ActionResult.HabitKindLimit, svc.EditGoalText("일기 쓰기")); // 문구가 같아도 열매가 다르면 새 종류
            Assert.AreEqual(ActionResult.Ok, svc.EditGoalText(" 물 1L 마시기 "));  // 같은 습관(앞뒤 공백만 다름)은 됨
        }

        [Test] public void OneHabitPerFruit()
        {
            var data = new SaveData { gardenBook = { new GardenBookEntry(), new GardenBookEntry() } }; // 3칸
            var svc = new HabitService(data, ClockAt(1));
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("물 1L 마시기", FruitTypes.Apple));
            Assert.AreEqual(ActionResult.FruitInUse, svc.PlantSeed("영단어 10개", FruitTypes.Apple));
            Assert.AreEqual(ActionResult.Ok, svc.PlantSeed("영단어 10개", FruitTypes.Grape));
            Assert.AreEqual(GrowthRules.MaxHabits, FruitTypes.All.Length);
        }

        [Test] public void HabitSlots_Always5_FromStart()
        {
            Assert.AreEqual(5, GrowthRules.HabitSlots(0));
            Assert.AreEqual(5, GrowthRules.HabitSlots(30));
        }

        [Test] public void EachHabit_HasOwnProgressAndWilting()
        {
            var data = new SaveData { gardenBook = { new GardenBookEntry(), new GardenBookEntry() } }; // 3칸
            var clock = ClockAt(1);
            var svc = new HabitService(data, clock);
            svc.PlantSeed("물 1L 마시기"); var a = svc.Current.treeId;
            svc.PlantSeed("영단어 10개", FruitTypes.Peach); var b = svc.Current.treeId;
            NextDay(clock); svc.Select(a); svc.AchieveToday();   // a만 달성
            NextDay(clock); NextDay(clock); svc.RefreshDailyState();
            svc.Select(a); Assert.AreEqual(WiltingState.WiltingWarning, svc.Current.wilting); Assert.AreEqual(100, svc.Current.totalXp);
            svc.Select(b); Assert.AreEqual(WiltingState.SevereWilting, svc.Current.wilting); Assert.AreEqual(0, svc.Current.totalXp);
        }

        [Test] public void SunlightBoostClampedTo50_80()
        {
            var (svc, _) = NewGame();
            svc.ApplySunlightBoost(999);
            Assert.AreEqual(80, svc.Current.totalXp);
        }
    }
}
