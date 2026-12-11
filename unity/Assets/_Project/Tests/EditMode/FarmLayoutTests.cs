using System.Collections.Generic;
using MiniGarden.FruitHabit.Domain;
using MiniGarden.FruitHabit.Logic;
using NUnit.Framework;

namespace MiniGarden.Tests
{
    public class FarmLayoutTests
    {
        static TreeProgress T(string planted) => new TreeProgress { treeId = planted, plantedDate = planted };

        [Test] public void NoTrees_ShowsOneEmptyPlot()
        {
            Assert.AreEqual(1, FarmLayout.PlotCount(0, 0, true));
            Assert.AreEqual(1, FarmLayout.PlotCount(0, 0, false));
            var plots = FarmLayout.Plots(new SaveData(), false);
            Assert.AreEqual(1, plots.Count); Assert.IsTrue(plots[0].IsEmpty);
        }

        [Test] public void PlotCount_CountsGrowingTrees_AndEmptyOnlyWhenHabitCanBeAdded()
        {
            Assert.AreEqual(4, FarmLayout.PlotCount(2, 1, true));   // 나무 3 + 빈 밭
            Assert.AreEqual(7, FarmLayout.PlotCount(2, 5, false));  // 습관 5개 다 참 → 빈 밭 없음
        }

        [Test] public void Plots_AreInPlantedOrder_WithEmptyLast()
        {
            var d = new SaveData();
            d.farmTrees.Add(T("2026-11-01")); d.farmTrees.Add(T("2026-11-20"));
            d.growingTrees.Add(T("2026-11-10"));
            var p = FarmLayout.Plots(d, true);
            Assert.AreEqual(4, p.Count);
            Assert.AreEqual("2026-11-01", p[0].tree.plantedDate); Assert.IsFalse(p[0].growing);
            Assert.AreEqual("2026-11-10", p[1].tree.plantedDate); Assert.IsTrue(p[1].growing);
            Assert.AreEqual("2026-11-20", p[2].tree.plantedDate);
            Assert.IsTrue(p[3].IsEmpty);
        }

        static TreeProgress H(string planted, string goal, string fruit) => new TreeProgress { treeId = planted + goal + fruit, plantedDate = planted, goal = new GoalData { text = goal }, fruitType = fruit };
        static void Z(FarmLayout.Zone z, float x0, float y0, float x1, float y1)
        { Assert.AreEqual(x0, z.x0, 1e-3); Assert.AreEqual(y0, z.y0, 1e-3); Assert.AreEqual(x1, z.x1, 1e-3); Assert.AreEqual(y1, z.y1, 1e-3); }

        [Test] public void FieldZones_MatchWebPreview() // 값은 미리보기 farmZones + 우물 비켜나기(wdx)로 계산
        {
            var a = FarmLayout.FieldZones(new[] { 1, 1, 1, 0 });                   // 1그루짜리만 → 예전 SlotAt과 같음
            for (int i = 0; i < 4; i++) Z(a[i], FarmLayout.SlotAt(i).x0, FarmLayout.SlotAt(i).y0, FarmLayout.SlotAt(i).x1, FarmLayout.SlotAt(i).y1);
            var b = FarmLayout.FieldZones(new[] { 6, 3, 1, 0 });
            Z(b[0], 3.5f, 6f, 12.1f, 11.8f); Z(b[1], 24.5f, 15f, 30.3f, 20.8f); Z(b[2], 24.05f, 20.95f, 27.05f, 23.95f); Z(b[3], 31.1f, 23f, 34.1f, 26f);
            Assert.AreEqual(5.6f, FarmLayout.ShiftX(b[0]), 1e-3);
            var c = FarmLayout.FieldZones(new[] { 4, 1 });
            Z(c[0], 3.5f, 6f, 9.3f, 11.8f); Z(c[1], 19.6f, 14.3f, 22.6f, 17.3f);
        }

        [Test] public void Fields_GroupSameHabit_Max6_EmptyLast()
        {
            var d = new SaveData();
            for (int i = 0; i < 7; i++) d.farmTrees.Add(H($"2026-11-0{i + 1}", "물 1L 마시기", FruitTypes.Apple)); // 같은 습관 7그루 → 6 + 1
            d.farmTrees.Add(H("2026-11-03", "물 1L 마시기", FruitTypes.Grape));    // 문구가 같아도 열매가 다르면 다른 밭
            d.growingTrees.Add(H("2026-11-20", "물 1L 마시기", FruitTypes.Apple)); // 키우는 나무도 같은 습관 밭(두 번째 부분)에
            var f = FarmLayout.Fields(d, true);
            Assert.AreEqual(4, f.Count);
            Assert.AreEqual(6, f[0].trees.Count); Assert.AreEqual(0, f[0].part);
            Assert.AreEqual(2, f[1].trees.Count); Assert.AreEqual(1, f[1].part); Assert.IsTrue(f[1].trees[1].growing); // 같은 습관의 다음 밭은 바로 뒤
            Assert.AreEqual("물 1L 마시기|" + FruitTypes.Grape, f[2].habitKey);  // 다른 습관은 그다음(습관을 처음 심은 날 순서)
            Assert.IsTrue(f[3].IsEmpty);
            Assert.AreEqual(f[0].zone.x0 + 1.5f + 2 * FarmLayout.PlotGap, f[0].trees[2].gx, 1e-4); // 3x2: 셋째 나무는 첫 줄 오른쪽 끝
            Assert.AreEqual(f[0].zone.y0 + 1.5f + FarmLayout.PlotGap, f[0].trees[3].gy, 1e-4);      // 넷째부터 둘째 줄
            Assert.IsFalse(FarmLayout.Fields(d, false)[f.Count - 2].IsEmpty);   // 습관을 더 못 넣으면 빈 밭 없음
            Assert.AreEqual(3, FarmLayout.Fields(d, false).Count);
        }

        [Test] public void Fields_DoNotOverlapEachOther_Well_House()
        {
            var counts = new[] { 6, 4, 6, 2, 1, 6, 3, 0 };
            var zs = FarmLayout.FieldZones(counts); var well = FarmLayout.WellAt(FarmLayout.ShiftX(zs[0]));
            for (int i = 0; i < zs.Count; i++)
            {
                Assert.IsFalse(zs[i].Overlaps(well), $"우물과 겹침 {i}");
                Assert.IsFalse(zs[i].Overlaps(FarmLayout.House), $"집과 겹침 {i}");
                for (int j = 0; j < i; j++) Assert.IsFalse(zs[i].Overlaps(zs[j]), $"밭끼리 겹침 {j}-{i}");
            }
        }

        [Test] public void Slots_MatchWebPreview()
        {
            // 미리보기 isoSlot과 같은 값
            var z0 = FarmLayout.SlotAt(0); Assert.AreEqual(3.5f, z0.x0); Assert.AreEqual(6f, z0.y0);
            var z1 = FarmLayout.SlotAt(1); Assert.AreEqual(15.25f, z1.x0, 1e-4); Assert.AreEqual(12.75f, z1.y0, 1e-4);
            var z2 = FarmLayout.SlotAt(2); Assert.AreEqual(15.5f, z2.x0, 1e-4); Assert.AreEqual(18f, z2.y0, 1e-4);
            var p = FarmLayout.ToScreen(5f, 7.5f, 195f); Assert.AreEqual(115f, p.x, 1e-3); Assert.AreEqual(350f, p.y, 1e-3); // OriginY 150
        }

        [Test] public void Slots_NeverOverlap_EachOther_Well_House_OrPath()
        {
            var zs = new List<FarmLayout.Zone>();
            for (int i = 0; i < 40; i++)
            {
                var z = FarmLayout.SlotAt(i);
                foreach (var o in zs) Assert.IsFalse(z.Overlaps(o), $"밭끼리 겹침 {i} {z} {o}");
                Assert.IsFalse(z.Overlaps(FarmLayout.Well), $"우물과 겹침 {i}");
                Assert.IsFalse(z.Overlaps(FarmLayout.House), $"집과 겹침 {i}");
                for (float y = z.y0; y <= z.y1; y += .25f) // 오솔길(폭 약 ±0.7칸)을 밟지 않음
                    Assert.IsFalse(z.x0 < FarmLayout.PathX(y) + .7f && FarmLayout.PathX(y) - .7f < z.x1, $"오솔길과 겹침 {i}");
                zs.Add(z);
            }
            Assert.IsFalse(FarmLayout.Well.Overlaps(FarmLayout.House));
        }

        [Test] public void Slots_StayOnPhoneWidth()
        {
            for (int i = 0; i < 40; i++)
            {
                var z = FarmLayout.SlotAt(i);
                float left = FarmLayout.ToScreen(z.x0, z.y1, 195f).x, right = FarmLayout.ToScreen(z.x1, z.y0, 195f).x;
                Assert.That(left, Is.GreaterThanOrEqualTo(0f), $"{i} 왼쪽 밖"); Assert.That(right, Is.LessThanOrEqualTo(390f), $"{i} 오른쪽 밖");
            }
        }

        [Test] public void WorldHeight_GrowsWithPlots()
        {
            Assert.AreEqual(700f, FarmLayout.WorldHeight(1, 700f));
            Assert.Greater(FarmLayout.WorldHeight(9, 700f), FarmLayout.WorldHeight(5, 700f));
        }
    }
}
