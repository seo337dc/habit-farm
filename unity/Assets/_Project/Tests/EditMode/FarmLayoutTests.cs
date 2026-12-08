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
