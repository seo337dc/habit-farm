using System;
using MiniGarden.Bridge.Storage;
using MiniGarden.FruitHabit.Domain;

namespace MiniGarden.FruitHabit.Logic
{
    /// SaveData ↔ 문자열. Unity는 JsonUtility(JsonUtilitySaveCodec), 로직 테스트는 System.Text.Json.
    public interface ISaveCodec
    {
        string ToJson(SaveData data);
        SaveData FromJson(string json); // 못 읽으면 예외 또는 null
    }

    /// 저장·불러오기 규칙 (Unity 의존 없음).
    /// - 키 하나(SaveKey)에 SaveData 전체를 JSON으로 저장
    /// - 처음이면 새 SaveData, 깨진 값이면 원본을 BackupKey에 옮겨 두고 새로 시작(지우지 않음)
    /// - 불러온 뒤 Normalize로 빠진 값 채우기(옛 저장 호환)
    public sealed class SaveSystem
    {
        public const string SaveKey = "habit-farm-save";
        public const string BackupKey = "habit-farm-save-broken";
        public const int CurrentSchema = 3; // 3: 레벨·열린 집·열매 보관함·완성 밭(2026-12-08~)

        readonly ISaveStore store;
        readonly ISaveCodec codec;
        string lastSaved;                    // 같은 내용이면 다시 안 씀

        public SaveSystem(ISaveStore store, ISaveCodec codec) { this.store = store; this.codec = codec; }

        public enum LoadResult { New, Loaded, Recovered }

        public void Load(Action<SaveData, LoadResult> done)
        {
            store.Load(SaveKey, raw =>
            {
                if (string.IsNullOrEmpty(raw)) { done?.Invoke(Normalize(new SaveData()), LoadResult.New); return; }
                SaveData data = null;
                try { data = codec.FromJson(raw); } catch { data = null; }
                if (data == null)
                {
                    store.Save(BackupKey, raw, null); // 깨진 원본은 남겨 둠(나중에 살릴 수 있게)
                    done?.Invoke(Normalize(new SaveData()), LoadResult.Recovered);
                    return;
                }
                lastSaved = raw;
                done?.Invoke(Normalize(data), LoadResult.Loaded);
            });
        }

        /// 바뀐 게 있을 때만 저장. done(true) = 저장됨 또는 바뀐 게 없음
        public void Save(SaveData data, Action<bool> done = null)
        {
            var json = codec.ToJson(data);
            if (json == lastSaved) { done?.Invoke(true); return; }
            store.Save(SaveKey, json, ok => { if (ok) lastSaved = json; done?.Invoke(ok); });
        }

        /// 처음부터 다시: 저장값 지우기
        public void Clear(Action<bool> done = null) { lastSaved = null; store.Remove(SaveKey, done); }

        /// 옛 저장이나 빠진 값을 채움. JsonUtility는 없는 필드를 기본값(목록은 빈 목록, 문자열은 null)으로 두지만, 다른 코덱·손상 대비로 모두 확인.
        public static SaveData Normalize(SaveData d)
        {
            if (d == null) d = new SaveData();
            d.growingTrees ??= new System.Collections.Generic.List<TreeProgress>();
            d.farmTrees ??= new System.Collections.Generic.List<TreeProgress>();
            d.gardenBook ??= new System.Collections.Generic.List<GardenBookEntry>();
            d.fruitBag ??= new System.Collections.Generic.List<FruitStock>();
            d.unlockedHouses ??= new System.Collections.Generic.List<string>();
            d.growingTrees.RemoveAll(t => t == null);
            d.farmTrees.RemoveAll(t => t == null);
            foreach (var t in d.growingTrees) FixTree(t);
            foreach (var t in d.farmTrees) FixTree(t);
            if (d.level < 1) d.level = 1;
            if (d.decorCurrency < 0) d.decorCurrency = 0;
            if (d.growingTrees.Count > 0 && !d.growingTrees.Exists(t => t.treeId == d.selectedTreeId))
                d.selectedTreeId = d.growingTrees[0].treeId;
            if (d.schemaVersion < CurrentSchema) d.schemaVersion = CurrentSchema;
            return d;
        }

        static void FixTree(TreeProgress t)
        {
            t.goal ??= new GoalData { text = "" };
            if (string.IsNullOrEmpty(t.treeId)) t.treeId = Guid.NewGuid().ToString("N");
            if (string.IsNullOrEmpty(t.fruitType)) t.fruitType = FruitTypes.Apple;
            if (t.farmFruits < 0) t.farmFruits = 0;
            if (t.farmFruits > GrowthRules.FarmFruitMax) t.farmFruits = GrowthRules.FarmFruitMax;
        }
    }
}
