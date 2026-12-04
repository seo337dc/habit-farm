using System.Collections.Generic;
using MiniGarden.FruitHabit.Logic;
using NUnit.Framework;

namespace MiniGarden.Tests
{
    public class FarmLayoutTests
    {
        [Test] public void EmptyFarm_ShowsOneEmptyPlot()
        {
            Assert.AreEqual(1, FarmLayout.Cells(0).Count);
        }

        [Test] public void Cells_NeverOverlap_AndGrowAroundCenter()
        {
            var seen = new HashSet<(int, int)>();
            int min = 0, max = 0;
            foreach (var c in FarmLayout.Cells(40))
            {
                Assert.IsTrue(seen.Add((c.col, c.row)), $"겹침 {c}");
                Assert.That(c.row, Is.InRange(0, 1));
                min = System.Math.Min(min, c.col); max = System.Math.Max(max, c.col);
            }
            Assert.LessOrEqual(System.Math.Abs(max + min), 1); // 좌우 균형 있게 늘어남
        }
    }
}
