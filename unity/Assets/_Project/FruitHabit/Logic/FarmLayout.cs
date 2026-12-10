using System.Collections.Generic;
using MiniGarden.FruitHabit.Domain;

namespace MiniGarden.FruitHabit.Logic
{
    /// 농장 화면 배치 규칙 — 2.5D 아이소메트릭 쿼터뷰 (웹 미리보기 isoP/isoSlot/drawFarm과 같음).
    /// 위아래·좌우 스크롤. 마름모 격자: 화면 x = originX + (x - y) * TileW/2, 화면 y = originY + (x + y) * TileH/2 (TileH/TileW = 0.5 → 약 26.6°).
    /// 지금 미리보기와 같은 배치는 Fields(같은 습관 나무를 한 밭에, 최대 6그루, 2026-12-10 C#에 옮김).
    /// SlotAt/Plots는 예전 배치(밭 하나 = 나무 하나) — 1그루짜리 밭 자리 계산과 예전 테스트용으로 남겨 둠.
    /// 습관을 더 추가할 수 있으면(또는 나무가 하나도 없으면) 맨 끝에 빈 밭 1칸. 잠긴 칸 없음, 화면은 위아래 스크롤.
    public static class FarmLayout
    {
        public const float TileW = 64f, TileH = 32f;  // 화면 픽셀 기준 (미리보기 390px 폭)
        public const float OriginY = 150f;             // 위쪽 HUD 자리 + 과일 창고 자리(2026-12-08, 미리보기 ISO.OY와 같게)
        public const float PlotSize = 3f;              // 밭 한 칸 = 격자 3x3

        /// 격자 위의 사각형 구역 (화면에서는 마름모)
        public struct Zone
        {
            public float x0, y0, x1, y1;
            public Zone(float x0, float y0, float w, float h) { this.x0 = x0; this.y0 = y0; x1 = x0 + w; y1 = y0 + h; }
            public float CenterX => (x0 + x1) / 2f;
            public float CenterY => (y0 + y1) / 2f;
            public bool Overlaps(Zone o) => x0 < o.x1 && o.x0 < x1 && y0 < o.y1 && o.y0 < y1;
            public override string ToString() => $"[{x0},{y0}~{x1},{y1}]";
        }

        public struct ScreenPoint
        {
            public float x, y;
            public ScreenPoint(float x, float y) { this.x = x; this.y = y; }
        }

        /// 고정 구역: 우물(앞 왼쪽 울타리가 트임), 집 자리. 동물은 목장 없이 농장 땅을 돌아다니며 이 구역과 밭을 피함.
        public static readonly Zone Well = new Zone(8f, 5.5f, 3f, 3f);
        public static readonly Zone House = new Zone(3.4f, -1.5f, 5f, 4f); // 2026-12-08 오른쪽으로(과일 창고 자리)
        public static readonly Zone FruitStore = new Zone(-1.6f, 1.2f, 3.4f, 3.2f); // 과일 창고(2026-12-08, 미리보기 ISO_STORE)

        /// 화면 폭 양옆으로 더 있는 땅(픽셀). 월드 폭 = 화면 폭 + SideMargin * 2, 좌우로도 밀어 봄.
        public const float SideMargin = 160f;

        /// 오솔길 중심선: 격자 x ≈ 13.6 줄기를 따라 부드럽게 굽음 (화면 오른쪽 위 → 왼쪽 아래)
        public static float PathX(float y) => 13.6f + 0.6f * (float)System.Math.Sin(y * 0.35f);

        /// 격자 → 화면 (originX는 보통 화면 폭의 가운데)
        public static ScreenPoint ToScreen(float x, float y, float originX) =>
            new ScreenPoint(originX + (x - y) * TileW / 2f, OriginY + (x + y) * TileH / 2f);

        /// i번째 밭 자리. 0번은 왼쪽 위, 그다음은 오솔길 오른쪽으로 오른쪽·왼쪽 번갈아 아래로 (개수 제한 없음).
        /// 중심을 s = x + y(아래로), d = x - y(오른쪽으로)로 정함.
        public static Zone SlotAt(int index)
        {
            if (index == 0) return new Zone(3.5f, 6f, PlotSize, PlotSize);
            int k = (index - 1) / 2; bool right = (index - 1) % 2 == 0;
            float s = right ? 31f + 9f * k : 36.5f + 9f * k, d = right ? 2.5f : -2.5f;
            float cx = (s + d) / 2f, cy = (s - d) / 2f;
            return new Zone(cx - PlotSize / 2f, cy - PlotSize / 2f, PlotSize, PlotSize);
        }

        /// 농장에 그릴 밭 수: 내 모든 나무 + (습관을 더 추가할 수 있거나 나무가 없으면) 빈 밭 1칸
        public static int PlotCount(int farmTreeCount, int growingTreeCount, bool canAddHabit)
        {
            int trees = farmTreeCount + growingTreeCount;
            return trees + (canAddHabit || trees == 0 ? 1 : 0);
        }

        /// 밭 하나에 들어가는 것
        public struct Plot
        {
            public Zone zone;
            public TreeProgress tree;   // 빈 밭이면 null
            public bool growing;        // 정원에서 키우는 나무(수확 후 아직 안 옮긴 나무 포함)
            public bool IsEmpty => tree == null;
        }

        /// 실제 저장 데이터로 밭 목록 만들기 (심은 날 순서, 같은 날이면 농장 나무 먼저)
        public static List<Plot> Plots(SaveData data, bool canAddHabit)
        {
            var trees = new List<(TreeProgress t, bool growing, int order)>();
            int n = 0;
            foreach (var t in data.farmTrees) trees.Add((t, false, n++));
            foreach (var t in data.growingTrees) trees.Add((t, true, n++));
            trees.Sort((a, b) =>
            {
                int c = string.CompareOrdinal(a.t.plantedDate ?? "", b.t.plantedDate ?? "");
                return c != 0 ? c : a.order.CompareTo(b.order);
            });
            var list = new List<Plot>();
            for (int i = 0; i < trees.Count; i++) list.Add(new Plot { zone = SlotAt(i), tree = trees[i].t, growing = trees[i].growing });
            if (canAddHabit || trees.Count == 0) list.Add(new Plot { zone = SlotAt(trees.Count) });
            return list;
        }

        // ───────── 습관 밭 묶기 (2026-12-07~08 동찬, 미리보기 farmHabits/farmZones와 같음) ─────────
        // 같은 습관(목표 문구 + 열매)의 나무는 한 밭에 모음. 밭 하나 최대 GrowthRules.FieldMaxTrees(6)그루, 넘치면 같은 습관의 다음 밭.
        // 밭 모양: 1그루 1x1, 2~4그루 2x2, 5~6그루 3x2(가로 3 · 세로 2). 나무 사이 PlotGap칸. 나무는 뒤(위)부터 칸을 채움.
        public const float PlotGap = 2.8f;
        public static int PlotCols(int n) => n <= 1 ? 1 : n <= 4 ? 2 : 3;
        public static int PlotRows(int n) { int c = PlotCols(n); return System.Math.Max(1, (n + c - 1) / c); }
        public static float FieldWidth(int n) => PlotSize + PlotGap * (PlotCols(n) - 1);   // 격자 x 방향
        public static float FieldDepth(int n) => PlotSize + PlotGap * (PlotRows(n) - 1);   // 격자 y 방향

        public struct FieldTree
        {
            public TreeProgress tree;
            public bool growing;     // 정원에서 키우는 나무
            public float gx, gy;     // 나무 밑동 격자 좌표 (ToScreen으로 화면 좌표)
        }

        /// 밭 하나(습관 하나의 한 부분). 빈 밭이면 trees가 비어 있음
        public class Field
        {
            public Zone zone;
            public string habitKey;  // 목표|열매, 빈 밭이면 null
            public int part;         // 같은 습관의 몇 번째 밭(0부터)
            public List<FieldTree> trees = new List<FieldTree>();
            public bool IsEmpty => habitKey == null;
        }

        /// 첫 밭이 커진 만큼 우물·오솔길·다음 밭들이 오른쪽으로 비켜나는 양(격자 x)
        public static float ShiftX(Zone first) => System.Math.Max(0f, first.x1 - 6.5f);
        public static Zone WellAt(float shiftX) => new Zone(8f + shiftX, 5.5f, 3f, 3f);
        public static float PathX(float y, float shiftX) => PathX(y) + shiftX;

        /// 밭 자리: 0번은 왼쪽 위(위 꼭짓점 고정, 커지면 아래로 넓어짐), 그다음은 오솔길 양쪽에 번갈아 아래로. 큰 밭은 그만큼 다음 밭을 밀어냄.
        /// treeCounts[i] = i번째 밭의 나무 수(빈 밭은 0). 1그루짜리만 있으면 SlotAt(i)와 같은 자리. 반환값은 ShiftX까지 적용한 자리.
        public static List<Zone> FieldZones(IList<int> treeCounts)
        {
            var zones = new List<Zone>();
            float curR = 28f, curL = 33.5f; // 쪽마다 다음 밭이 들어갈 s(=x+y) 위치
            for (int i = 0; i < treeCounts.Count; i++)
            {
                int n = System.Math.Max(1, treeCounts[i]);
                float lx = FieldWidth(n), ly = FieldDepth(n), l = System.Math.Max(lx, ly);
                if (i == 0)
                {
                    var z0 = new Zone(3.5f, 6f, lx, ly);
                    curR = System.Math.Max(curR, z0.x1 + z0.y1 + 10f); curL = System.Math.Max(curL, z0.x1 + z0.y1 + 15.5f);
                    zones.Add(z0); continue;
                }
                bool right = (i - 1) % 2 == 0;
                float d = (right ? 1f : -1f) * (l / 2f + 1f), sc = (right ? curR : curL) + l;
                if (right) { curR = sc + l + 3f; curL = System.Math.Max(curL, sc - l + 2.5f); }
                else { curL = sc + l + 3f; curR = System.Math.Max(curR, sc - l + 2.5f); }
                float cx = (sc + d) / 2f, cy = (sc - d) / 2f;
                zones.Add(new Zone(cx - lx / 2f, cy - ly / 2f, lx, ly));
            }
            if (zones.Count > 0)
            {
                float dx = ShiftX(zones[0]);
                for (int i = 1; i < zones.Count; i++) { var z = zones[i]; z.x0 += dx; z.x1 += dx; zones[i] = z; }
            }
            return zones;
        }

        static string HabitKey(TreeProgress t) => (t.goal?.text ?? "") + "|" + t.fruitType;

        /// 저장 데이터로 습관 밭 목록 만들기. 나무는 심은 날 순서(같은 날이면 농장 나무 먼저), 밭 순서는 습관을 처음 심은 날 순서.
        /// 습관을 더 추가할 수 있으면(또는 나무가 없으면) 맨 끝에 빈 밭.
        public static List<Field> Fields(SaveData data, bool canAddHabit)
        {
            var trees = new List<(TreeProgress t, bool growing, int order)>();
            int n = 0;
            foreach (var t in data.farmTrees) trees.Add((t, false, n++));
            foreach (var t in data.growingTrees) trees.Add((t, true, n++));
            trees.Sort((a, b) =>
            {
                int c = string.CompareOrdinal(a.t.plantedDate ?? "", b.t.plantedDate ?? "");
                return c != 0 ? c : a.order.CompareTo(b.order);
            });
            var keys = new List<string>(); var byKey = new Dictionary<string, List<(TreeProgress t, bool growing, int order)>>();
            foreach (var e in trees)
            {
                var k = HabitKey(e.t);
                if (!byKey.TryGetValue(k, out var list)) { byKey[k] = list = new List<(TreeProgress, bool, int)>(); keys.Add(k); }
                list.Add(e);
            }
            var fields = new List<Field>();
            int max = GrowthRules.FieldMaxTrees;
            foreach (var k in keys)
            {
                var list = byKey[k];
                for (int i = 0; i < list.Count; i += max)
                {
                    var f = new Field { habitKey = k, part = i / max };
                    for (int j = i; j < System.Math.Min(list.Count, i + max); j++) f.trees.Add(new FieldTree { tree = list[j].t, growing = list[j].growing });
                    fields.Add(f);
                }
            }
            if (canAddHabit || fields.Count == 0) fields.Add(new Field());
            var counts = new List<int>(); foreach (var f in fields) counts.Add(f.trees.Count);
            var zones = FieldZones(counts);
            for (int i = 0; i < fields.Count; i++)
            {
                var f = fields[i]; f.zone = zones[i];
                int cols = PlotCols(f.trees.Count);
                for (int j = 0; j < f.trees.Count; j++)
                {
                    var ft = f.trees[j];
                    ft.gx = f.zone.x0 + 1.5f + (j % cols) * PlotGap; ft.gy = f.zone.y0 + 1.5f + (j / cols) * PlotGap;
                    f.trees[j] = ft;
                }
            }
            return fields;
        }

        /// 습관 밭 기준 화면 세로 길이
        public static float WorldHeight(List<Field> fields, float viewHeight)
        {
            float last = 0f;
            foreach (var f in fields) last = System.Math.Max(last, ToScreen(f.zone.x1, f.zone.y1, 0f).y);
            return System.Math.Max(viewHeight, last + 190f);
        }

        /// 화면 세로 길이: 맨 아래 밭의 아래 꼭짓점 + 아래 버튼 자리 (버튼 3개)
        public static float WorldHeight(int plotCount, float viewHeight)
        {
            float last = 0f;
            for (int i = 0; i < plotCount; i++) { var z = SlotAt(i); last = System.Math.Max(last, ToScreen(z.x1, z.y1, 0f).y); }
            return System.Math.Max(viewHeight, last + 190f);
        }
    }
}
