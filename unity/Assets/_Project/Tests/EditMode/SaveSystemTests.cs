using MiniGarden.Bridge.Storage;
using MiniGarden.FruitHabit.Domain;
using MiniGarden.FruitHabit.Logic;
using NUnit.Framework;

namespace MiniGarden.Tests
{
    /// 테스트용 코덱: Unity에서는 JsonUtility, 로직 테스트(.NET)에서는 System.Text.Json(필드 포함)
    sealed class TestCodec : ISaveCodec
    {
#if UNITY_5_3_OR_NEWER
        public string ToJson(SaveData d) => UnityEngine.JsonUtility.ToJson(d);
        public SaveData FromJson(string j) => UnityEngine.JsonUtility.FromJson<SaveData>(j);
#else
        static readonly System.Text.Json.JsonSerializerOptions O = new System.Text.Json.JsonSerializerOptions { IncludeFields = true };
        public string ToJson(SaveData d) => System.Text.Json.JsonSerializer.Serialize(d, O);
        public SaveData FromJson(string j) => System.Text.Json.JsonSerializer.Deserialize<SaveData>(j, O);
#endif
    }

    public class SaveSystemTests
    {
        static SaveData Played()
        {
            var svc = new HabitService(new SaveData(), HabitServiceTests.ClockAtDay(1));
            svc.PlantSeed("물 1L 마시기", FruitTypes.Apple);
            svc.AchieveToday();
            svc.PlantSeed("영단어 10개", FruitTypes.Grape);
            svc.Data.decorCurrency = 130; svc.Data.level = 2; svc.Data.unlockedHouses.Add("treehouse");
            svc.Data.fruitBag.Add(new FruitStock { fruitType = FruitTypes.Apple, count = 3 });
            return svc.Data;
        }

        [Test] public void FirstLoad_IsNewGame()
        {
            var sys = new SaveSystem(new MemorySaveStore(), new TestCodec());
            SaveData got = null; SaveSystem.LoadResult r = default;
            sys.Load((d, res) => { got = d; r = res; });
            Assert.AreEqual(SaveSystem.LoadResult.New, r);
            Assert.AreEqual(0, got.growingTrees.Count); Assert.AreEqual(1, got.level);
        }

        [Test] public void SaveThenLoad_KeepsEverything()
        {
            var store = new MemorySaveStore(); var data = Played();
            new SaveSystem(store, new TestCodec()).Save(data);
            SaveData got = null; SaveSystem.LoadResult r = default;
            new SaveSystem(store, new TestCodec()).Load((d, res) => { got = d; r = res; });
            Assert.AreEqual(SaveSystem.LoadResult.Loaded, r);
            Assert.AreEqual(2, got.growingTrees.Count);
            var apple = got.growingTrees.Find(t => t.fruitType == FruitTypes.Apple);
            Assert.AreEqual("물 1L 마시기", apple.goal.text); Assert.AreEqual(100, apple.totalXp); Assert.AreEqual(GrowthStage.Sprout, apple.stage);
            Assert.AreEqual(data.selectedTreeId, got.selectedTreeId);
            Assert.AreEqual(130, got.decorCurrency); Assert.AreEqual(2, got.level);
            Assert.AreEqual("treehouse", got.unlockedHouses[0]); Assert.AreEqual(3, got.fruitBag[0].count);
        }

        [Test] public void SameData_IsNotWrittenTwice_FailedSaveRetries()
        {
            var store = new MemorySaveStore(); var sys = new SaveSystem(store, new TestCodec()); var data = Played();
            sys.Save(data); sys.Save(data);
            Assert.AreEqual(1, store.SaveCount);                       // 바뀐 게 없으면 안 씀
            data.decorCurrency += 10; store.FailNext = true;
            bool ok = true; sys.Save(data, r => ok = r);
            Assert.IsFalse(ok);
            sys.Save(data);                                            // 실패한 건 다음에 다시 씀
            Assert.AreEqual(2, store.SaveCount);
        }

        [Test] public void BrokenSave_IsBackedUp_AndStartsNew()
        {
            var store = new MemorySaveStore(); store.Items[SaveSystem.SaveKey] = "{깨진 값";
            SaveSystem.LoadResult r = default; SaveData got = null;
            new SaveSystem(store, new TestCodec()).Load((d, res) => { got = d; r = res; });
            Assert.AreEqual(SaveSystem.LoadResult.Recovered, r);
            Assert.AreEqual("{깨진 값", store.Items[SaveSystem.BackupKey]);
            Assert.IsNotNull(got.growingTrees);
        }

        [Test] public void Normalize_FillsMissingValues_FromOldSave()
        {
            var d = new SaveData { schemaVersion = 2, level = 0, farmTrees = null, fruitBag = null, unlockedHouses = null, selectedTreeId = "없음" };
            d.growingTrees.Add(new TreeProgress { treeId = "a", goal = null, fruitType = null, farmFruits = 9 });
            d = SaveSystem.Normalize(d);
            Assert.AreEqual(1, d.level); Assert.AreEqual(SaveSystem.CurrentSchema, d.schemaVersion);
            Assert.IsNotNull(d.farmTrees); Assert.IsNotNull(d.fruitBag); Assert.IsNotNull(d.unlockedHouses);
            Assert.AreEqual("a", d.selectedTreeId);                    // 없는 나무를 고르고 있었으면 첫 나무로
            Assert.IsNotNull(d.growingTrees[0].goal); Assert.AreEqual(FruitTypes.Apple, d.growingTrees[0].fruitType);
            Assert.AreEqual(GrowthRules.FarmFruitMax, d.growingTrees[0].farmFruits);
        }
    }
}
