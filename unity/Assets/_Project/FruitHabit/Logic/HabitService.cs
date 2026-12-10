using System.Collections.Generic;
using System;
using MiniGarden.Core.Time;
using MiniGarden.FruitHabit.Domain;

namespace MiniGarden.FruitHabit.Logic
{
    public enum ActionResult { Ok, NoTree, AlreadyDoneToday, NotAchievedToday, NotReady, InvalidGoal, NotWilting, InvalidFruit, Harvested, NoSlot, FruitInUse, HabitKindLimit }

    /// 게임 규칙 전부. Unity 의존 없음 → EditMode 테스트로 검증.
    public sealed class HabitService
    {
        readonly IClock clock;
        public SaveData Data { get; }

        public HabitService(SaveData data, IClock clock)
        {
            Data = data ?? new SaveData();
            this.clock = clock;
        }

        /// 지금 고른 나무 (없으면 null). 달성·광고·수확은 모두 이 나무에 적용.
        public TreeProgress Current => Data.growingTrees.Find(t => t.treeId == Data.selectedTreeId)
                                       ?? (Data.growingTrees.Count > 0 ? Data.growingTrees[0] : null);
        TreeProgress Tree => Current;

        /// 정원에 둘 수 있는 나무 수 / 새 습관을 더 심을 수 있는지
        public int HabitSlots => GrowthRules.HabitSlots(Data.gardenBook.Count);
        public bool CanAddHabit => Data.growingTrees.Count < HabitSlots;

        /// 지금 키우는 중인 열매인지 (수확을 끝낸 나무는 제외 → 같은 열매로 새 습관 가능)
        /// 지금까지 등록한 습관 종류(목표 문구 + 열매, 농장 나무 포함)
        public int HabitKindCount
        {
            get
            {
                var keys = new HashSet<string>();
                foreach (var t in Data.farmTrees) keys.Add(HabitKey(t.goal?.text, t.fruitType));
                foreach (var t in Data.growingTrees) keys.Add(HabitKey(t.goal?.text, t.fruitType));
                return keys.Count;
            }
        }
        public int HabitKindLimit => GrowthRules.HabitKindLimit(Data.level);
        /// 이 목표+열매가 이미 등록한 습관인지 (다시 심기는 종류 수 제한과 상관없음)
        public bool IsKnownHabit(string goalText, string fruitType)
        {
            var k = HabitKey(goalText?.Trim(), fruitType);
            return Data.farmTrees.Exists(t => HabitKey(t.goal?.text, t.fruitType) == k)
                || Data.growingTrees.Exists(t => HabitKey(t.goal?.text, t.fruitType) == k);
        }
        /// 새 습관 종류를 더 등록할 수 있는지
        public bool CanRegisterNewHabit => HabitKindCount < HabitKindLimit;
        static string HabitKey(string goal, string fruit) => (goal ?? "") + "|" + fruit;

        public bool IsFruitInUse(string fruitType) =>
            Data.growingTrees.Exists(t => t.fruitType == fruitType && t.harvestedDate == null);

        public bool Select(string treeId)
        {
            if (!Data.growingTrees.Exists(t => t.treeId == treeId)) return false;
            Data.selectedTreeId = treeId;
            return true;
        }
        /// 수확을 끝낸 나무: 열매만 따고 정원에 서 있음. 성장·시듦 규칙은 더 적용 안 함.
        bool IsHarvested => Tree != null && Tree.harvestedDate != null;
        string Today => Kst.TodayKey(clock);

        // ── 씨앗 / 목표 ──────────────────────────────

        public ActionResult PlantSeed(string goalText, string fruitType = FruitTypes.Apple, string presetId = null)
        {
            if (!IsValidGoal(goalText)) return ActionResult.InvalidGoal;
            if (!FruitTypes.IsValid(fruitType)) return ActionResult.InvalidFruit;
            if (!CanAddHabit) return ActionResult.NoSlot;   // 교체가 아니라 추가 (최대 HabitSlots)
            if (IsFruitInUse(fruitType)) return ActionResult.FruitInUse; // 열매 하나 = 습관 하나
            if (!IsKnownHabit(goalText, fruitType) && !CanRegisterNewHabit) return ActionResult.HabitKindLimit; // 새 습관은 레벨 업 전까지 금지
            var tree = new TreeProgress
            {
                treeId = Guid.NewGuid().ToString("N"),
                fruitType = fruitType,
                goal = new GoalData { text = goalText.Trim(), presetId = presetId },
                plantedDate = Today,
            };
            Data.growingTrees.Add(tree);
            Data.selectedTreeId = tree.treeId;
            return ActionResult.Ok;
        }

        /// 문구만 바꿈. 진행도 유지.
        public ActionResult EditGoalText(string goalText)
        {
            if (Tree == null) return ActionResult.NoTree;
            if (Tree.harvestedDate != null) return ActionResult.Harvested;          // 수확한 나무는 문구를 못 바꿈
            if (!IsValidGoal(goalText)) return ActionResult.InvalidGoal;
            // 문구를 바꾸면 습관 종류(목표+열매)가 바뀜 → 종류가 늘어나는데 이미 다 찼으면 막음 (미리보기 G.editGoal과 같음)
            var keys = new HashSet<string>();
            foreach (var t in Data.farmTrees) keys.Add(HabitKey(t.goal?.text, t.fruitType));
            foreach (var t in Data.growingTrees) keys.Add(t == Tree ? HabitKey(goalText.Trim(), t.fruitType) : HabitKey(t.goal?.text, t.fruitType));
            if (keys.Count > HabitKindCount && keys.Count > HabitKindLimit) return ActionResult.HabitKindLimit;
            Tree.goal.text = goalText.Trim();
            Tree.goal.presetId = null;
            return ActionResult.Ok;
        }

        public static bool IsValidGoal(string s)
        {
            if (string.IsNullOrWhiteSpace(s)) return false;
            int len = s.Trim().Length;
            return len >= 2 && len <= 20;
        }

        // ── 앱 열 때 / 날짜 바뀔 때 호출 ─────────────

        /// 마지막 달성일(없으면 심은 날) 기준으로 시듦 판정.
        public void RefreshDailyState()
        {
            Data.lastOpenedDate = Today;
            foreach (var t in Data.growingTrees) RefreshTree(t);
        }

        /// 같은 습관으로 수확한 나무가 (아직 완성 안 된 것만) 6그루 모이면 밭 완성 → 레벨 +1, 잠긴 집 하나 해제.
        /// 열린 집 id를 돌려줌 (완성 안 됐으면 null, 더 열 집이 없으면 "")
        string CheckFieldComplete(TreeProgress done)
        {
            var same = new List<TreeProgress>();
            foreach (var t in Data.farmTrees) if (t.harvestedDate != null && !t.completedField && IsSameHabit(t, done)) same.Add(t);
            foreach (var t in Data.growingTrees) if (t.harvestedDate != null && !t.completedField && IsSameHabit(t, done)) same.Add(t);
            if (same.Count < GrowthRules.FieldMaxTrees) return null;
            same.Sort((a, b) => string.CompareOrdinal(a.plantedDate, b.plantedDate));
            for (int i = 0; i < GrowthRules.FieldMaxTrees; i++) same[i].completedField = true;
            Data.level++;
            foreach (var id in GrowthRules.LockedHouseOrder)
                if (!Data.unlockedHouses.Contains(id)) { Data.unlockedHouses.Add(id); return id; }
            return "";
        }

        /// 마지막 수확으로 밭이 완성됐으면 열린 집 id ("" = 더 열 집 없음), 아니면 null. 화면이 축하 메시지를 띄울 때 씀
        public string LastFieldUnlock { get; private set; }

        void RefreshTree(TreeProgress Tree)
        {
            if (Tree == null || Tree.harvestedDate != null) return;

            int missed = Kst.DaysBetween(StreakAnchor(Tree), Today) - 1; // 어제까지 빠진 날 수

            if (missed <= 0) return;                 // 어제 또는 오늘 달성 → 변화 없음
            if (Tree.streak > 0) Tree.streakBeforeWilt = Tree.streak;
            Tree.streak = 0;                          // 하루라도 빠지면 스트릭 초기화
            var next = missed == 1 ? WiltingState.WiltingWarning : WiltingState.SevereWilting;
            if (next > Tree.wilting) Tree.wilting = next; // 더 나빠지기만 함
            // XP·단계는 깎지 않음 (2026-12-03 결정)
        }

        /// 스트릭이 이어지는 기준일: 마지막 달성일과 영양제로 메운 날 중 늦은 날 (없으면 심은 날)
        string StreakAnchor() => StreakAnchor(Tree);
        static string StreakAnchor(TreeProgress Tree)
        {
            string a = Tree.lastAchievedDate ?? Tree.plantedDate;
            string r = Tree.rescuedUntilDate;
            return r != null && string.CompareOrdinal(r, a) > 0 ? r : a;
        }

        // ── 목표 달성 / 보너스 ───────────────────────

        public ActionResult AchieveToday()
        {
            if (Tree == null) return ActionResult.NoTree;
            if (IsHarvested) return ActionResult.Harvested;
            RefreshDailyState();
            if (Tree.lastAchievedDate == Today) return ActionResult.AlreadyDoneToday;

            bool continued = (Tree.lastAchievedDate != null || Tree.rescuedUntilDate != null) &&
                             Kst.DaysBetween(StreakAnchor(), Today) == 1;
            Tree.streak = continued ? Tree.streak + 1 : 1;
            Tree.lastAchievedDate = Today;
            Tree.achievedDays++;
            Tree.wilting = WiltingState.Healthy;      // 달성하면 시듦 해제
            AddXp(GrowthRules.GoalXp);
            GrowFarmFruits(Tree);
            return ActionResult.Ok;
        }

        /// 같은 습관(목표 문구 + 열매)의 농장 나무마다 열매 +1 (최대 FarmFruitMax).
        /// 그 습관을 한 날에만 열림 (2026-12-08 동찬: 다른 습관을 해도 안 열림)
        void GrowFarmFruits(TreeProgress done)
        {
            foreach (var t in Data.farmTrees)
                if (IsSameHabit(t, done) && t.farmFruits < GrowthRules.FarmFruitMax) t.farmFruits++;
        }

        public static bool IsSameHabit(TreeProgress a, TreeProgress b) =>
            a.fruitType == b.fruitType && (a.goal?.text ?? "") == (b.goal?.text ?? "");

        /// 농장 나무 열매 따기: 다 찼을 때만. 딴 열매는 보관함으로.
        public ActionResult PickFarmFruits(string treeId, out int picked)
        {
            picked = 0;
            var t = Data.farmTrees.Find(x => x.treeId == treeId);
            if (t == null) return ActionResult.NoTree;
            if (t.farmFruits < GrowthRules.FarmFruitMax) return ActionResult.NotReady;
            picked = t.farmFruits;
            t.farmFruits = 0;
            var stock = Data.fruitBag.Find(x => x.fruitType == t.fruitType);
            if (stock == null) Data.fruitBag.Add(stock = new FruitStock { fruitType = t.fruitType });
            stock.count += picked;
            return ActionResult.Ok;
        }

        public int FruitCount(string fruitType) => Data.fruitBag.Find(x => x.fruitType == fruitType)?.count ?? 0;

        /// 미니 터치 액션 보너스: 오늘 목표 달성 후 하루 1회
        public ActionResult ClaimTouchBonus()
        {
            if (Tree == null) return ActionResult.NoTree;
            if (IsHarvested) return ActionResult.Harvested;
            if (Tree.lastAchievedDate != Today) return ActionResult.NotAchievedToday;
            if (Tree.lastBonusDate == Today) return ActionResult.AlreadyDoneToday;
            Tree.lastBonusDate = Today;
            AddXp(GrowthRules.BonusXp);
            return ActionResult.Ok;
        }

        // ── 보상형 광고 결과 적용 (광고 호출 자체는 4단계 Bridge) ──

        public bool CanUseNutrient()
        {
            if (Tree == null || IsHarvested) return false;
            RefreshDailyState();
            return Tree.wilting != WiltingState.Healthy;
        }

        /// 영양제: 시듦 해제 + 끊긴 스트릭 복구. 어제까지 빠진 날을 "메운 날"로 처리해서
        /// 오늘 달성하면 스트릭이 이어짐. (오늘 달성 횟수·XP·달성 일수는 그대로)
        public ActionResult ApplyNutrient()
        {
            if (!CanUseNutrient()) return Tree == null ? ActionResult.NoTree : ActionResult.NotWilting;
            Tree.wilting = WiltingState.Healthy;
            Tree.streak = Tree.streakBeforeWilt;
            Tree.streakBeforeWilt = 0;
            Tree.rescuedUntilDate = Kst.ToKey(Kst.Today(clock).AddDays(-1));
            return ActionResult.Ok;
        }

        /// amount는 50~80 범위로 잘림. (랜덤은 호출 쪽에서 → 테스트 쉬움)
        public ActionResult ApplySunlightBoost(int amount)
        {
            if (Tree == null) return ActionResult.NoTree;
            if (IsHarvested) return ActionResult.Harvested;
            AddXp(Math.Clamp(amount, GrowthRules.SunlightBoostMinXp, GrowthRules.SunlightBoostMaxXp));
            return ActionResult.Ok;
        }

        public void ApplyDecorBonus(int amount) => Data.decorCurrency += Math.Max(0, amount);

        // ── 수확 ─────────────────────────────────────

        public ActionResult Harvest(out GardenBookEntry entry)
        {
            entry = null;
            if (Tree == null) return ActionResult.NoTree;
            if (IsHarvested) return ActionResult.Harvested;
            if (Tree.stage != GrowthStage.HarvestReady) return ActionResult.NotReady;

            entry = new GardenBookEntry
            {
                goalText = Tree.goal.text,
                achievedDays = Tree.achievedDays,
                fruitType = Tree.fruitType,
                plantedDate = Tree.plantedDate,
                harvestDate = Today,
            };
            Data.gardenBook.Add(entry);
            Data.decorCurrency += GrowthRules.HarvestDecorReward;
            Tree.harvestedDate = Today;              // 열매만 따고 나무는 정원에 남음
            Tree.wilting = WiltingState.Healthy;
            LastFieldUnlock = CheckFieldComplete(Tree);
            return ActionResult.Ok;
        }

        /// "새로 씨앗 뿌리기": 수확한 나무를 농장으로 옮기고 그 자리를 비움 → PlantSeed 가능
        public ActionResult SowNewSeed()
        {
            if (Tree == null) return ActionResult.NoTree;
            if (!IsHarvested) return ActionResult.NotReady;
            var moved = Tree;
            Data.farmTrees.Add(moved);
            Data.growingTrees.Remove(moved);
            Data.selectedTreeId = Data.growingTrees.Count > 0 ? Data.growingTrees[0].treeId : null;
            return ActionResult.Ok;
        }

        void AddXp(int xp)
        {
            Tree.totalXp += xp;
            Tree.stage = GrowthRules.StageFor(Tree.totalXp, Tree.achievedDays);
        }
    }
}
