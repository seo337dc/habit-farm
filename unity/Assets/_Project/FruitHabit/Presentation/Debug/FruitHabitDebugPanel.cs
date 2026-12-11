using MiniGarden.Bridge.Ads;
using MiniGarden.Bridge.Storage;
using MiniGarden.FruitHabit.Presentation.Save;
using MiniGarden.Core.Time;
using MiniGarden.FruitHabit.Domain;
using MiniGarden.FruitHabit.Logic;
using UnityEngine;

namespace MiniGarden.FruitHabit.Presentation.DebugTools
{
    /// 로직 확인용 임시 화면. 아무 씬에서나 Play를 누르면 자동으로 뜸.
    /// 저장(2026-12-10): 시작할 때 불러오고, 버튼을 누를 때마다·앱이 멈출 때 저장(PlayerPrefs, 토스 SDK가 있으면 토스 저장소).
    /// "하루 넘기기"로 넘긴 날짜는 저장 안 함(테스트용).
    public sealed class FruitHabitDebugPanel : MonoBehaviour
    {
        OffsetClock clock;
        HabitService habit;
        MockRewardAdService ads;
        RewardAdController rewards;
        string goalInput = "물 1L 마시기";
        int fruitIndex;
        string log = "";
        Vector2 scroll;
        SaveSystem saves;
        bool loaded;

        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        static void AutoCreate()
        {
            if (FindObjectOfType<FruitHabitDebugPanel>() != null) return;
            var go = new GameObject("FruitHabitDebugPanel");
            DontDestroyOnLoad(go);
            go.AddComponent<FruitHabitDebugPanel>();
        }

        void Awake()
        {
#if APPS_IN_TOSS_SDK
            ISaveStore store = new MiniGarden.Bridge.Toss.TossSaveStore();
#else
            ISaveStore store = new PlayerPrefsSaveStore();
#endif
            saves = new SaveSystem(store, new JsonUtilitySaveCodec());
            StartGame(new SaveData());
            saves.Load((data, result) => { StartGame(data); loaded = true; Log($"불러오기: {result}"); });
        }

        void ResetGame()
        {
            saves.Clear();
            StartGame(new SaveData());
        }

        void StartGame(SaveData data)
        {
            clock = new OffsetClock();
            habit = new HabitService(data, clock);
            ads = new MockRewardAdService();
            rewards = new RewardAdController(habit, ads);
            log = "";
            Log("새 게임");
        }

        void Log(string msg) => log = $"[{Kst.TodayKey(clock)}] {msg}\n" + log;

        void OnGUI()
        {
            float s = Mathf.Max(1f, Screen.height / 900f);   // 화면 크기에 맞춰 확대
            GUI.matrix = Matrix4x4.Scale(new Vector3(s, s, 1));
            GUI.skin.button.fontSize = GUI.skin.label.fontSize = GUI.skin.textField.fontSize = 18;
            float w = Screen.width / s - 20, h = Screen.height / s - 20;

            GUILayout.BeginArea(new Rect(10, 10, w, h));
            scroll = GUILayout.BeginScrollView(scroll);

            habit.RefreshDailyState();
            var t = habit.Current;
            GUILayout.Label($"오늘(KST): {Kst.TodayKey(clock)}   (+{clock.DayOffset}일)");
            GUILayout.Label($"정원 나무 {habit.Data.growingTrees.Count}/{habit.HabitSlots}칸 (최대 {GrowthRules.MaxHabits}, 수확마다 1칸)");
            foreach (var g in habit.Data.growingTrees)
                if (Btn((g == t ? "▶ " : "") + $"{g.goal.text} · {g.fruitType}{(g.harvestedDate != null ? " · 수확함" : "")}")) habit.Select(g.treeId);
            if (t == null || habit.CanAddHabit)
            {
                GUILayout.Label(t == null ? "나무 없음. 목표를 정하고 씨앗을 심으세요." : "새 습관 추가하기");
                goalInput = GUILayout.TextField(goalInput, 20);
                if (Btn($"열매: {FruitTypes.All[fruitIndex]} (눌러서 바꾸기)")) fruitIndex = (fruitIndex + 1) % FruitTypes.All.Length;
                if (Btn("씨앗 심기")) Log($"씨앗 심기 → {habit.PlantSeed(goalInput, FruitTypes.All[fruitIndex])}");
                t = habit.Current;
            }
            if (t != null)
            {
                GUILayout.Label($"목표: {t.goal.text}   열매: {t.fruitType}");
                GUILayout.Label($"단계: {t.stage}   XP: {t.totalXp}   달성 일수: {t.achievedDays}");
                GUILayout.Label($"스트릭: {t.streak}   상태: {t.wilting}");

                if (Btn("오늘 목표 달성 (+100)")) Log($"달성 → {habit.AchieveToday()}");
                if (Btn("미니 터치 보너스 (+20)")) Log($"보너스 → {habit.ClaimTouchBonus()}");
                if (Btn("하루 넘기기")) { clock.DayOffset++; Log("하루 지남"); }

                GUILayout.Space(8);
                GUILayout.Label("광고 (Mock)");
                GUILayout.BeginHorizontal();
                if (Btn("다음 광고: 끝까지 봄")) ads.NextOutcome = AdOutcome.Rewarded;
                if (Btn("다음 광고: 중간에 닫음")) ads.NextOutcome = AdOutcome.Dismissed;
                GUILayout.EndHorizontal();
                GUILayout.Label($"다음 광고 결과: {ads.NextOutcome}");
                if (Btn("영양제 광고 (시듦 회복)"))
                    rewards.Request(RewardAdType.REWARD_NUTRIENT, r => Log($"영양제 → {r}"));
                if (Btn("햇살 광고 (+50~80 XP)"))
                    rewards.Request(RewardAdType.REWARD_SUNLIGHT_BOOST, r => Log($"햇살 → {r}"));

                if (t.harvestedDate == null && t.stage == GrowthStage.HarvestReady && Btn("수확하기"))
                    Log($"수확 → {habit.Harvest(out _)}");
                if (t.harvestedDate != null && Btn("새로 씨앗 뿌리기 (나무는 농장으로)"))
                    Log($"새로 씨앗 뿌리기 → {habit.SowNewSeed()} · 농장 {habit.Data.farmTrees.Count}그루");
            }

            GUILayout.Space(8);
            GUILayout.Label($"도감 {habit.Data.gardenBook.Count}개   꾸미기 재화 {habit.Data.decorCurrency}");
            if (Btn("처음부터 다시")) ResetGame();
            GUILayout.Label(log);

            GUILayout.EndScrollView();
            GUILayout.EndArea();
            if (loaded && GUI.changed) saves.Save(habit.Data); // 버튼을 누르면 저장(바뀐 게 없으면 안 씀)
        }

        void OnApplicationPause(bool paused) { if (paused && loaded) saves.Save(habit.Data); }
        void OnApplicationQuit() { if (loaded) saves.Save(habit.Data); }

        static bool Btn(string label) => GUILayout.Button(label, GUILayout.Height(44));
    }
}
