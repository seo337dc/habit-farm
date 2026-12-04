using System.Collections.Generic;

namespace MiniGarden.FruitHabit.Logic
{
    /// 농장 화면 배치 규칙 (웹 미리보기 farmCell/drawFarm과 같음).
    /// 울타리 마당을 비스듬히 본 모습: 뒤줄(row 0)/앞줄(row 1) 두 줄, 첫 칸 주위로 좌우로 늘어남.
    /// 잠긴 칸 없음. 수확한 나무 수 + 빈 밭 1칸(다음 나무 자리)을 그림. 화면은 좌우 스크롤.
    public static class FarmLayout
    {
        public struct Cell
        {
            public int col;   // 0이 가운데, 음수는 왼쪽
            public int row;   // 0 = 뒤줄, 1 = 앞줄
            public Cell(int col, int row) { this.col = col; this.row = row; }
            public override string ToString() => $"({col},{row})";
        }

        static readonly Cell[] First =
        {
            new Cell(0, 0), new Cell(0, 1), new Cell(1, 0), new Cell(-1, 1), new Cell(1, 1), new Cell(-1, 0),
        };

        /// i번째 칸 위치 (0부터, 겹치지 않음)
        public static Cell CellAt(int index)
        {
            if (index < First.Length) return First[index];
            int k = index - First.Length, ring = 2 + k / 4;
            switch (k % 4)
            {
                case 0: return new Cell(ring, 0);
                case 1: return new Cell(-ring, 1);
                case 2: return new Cell(ring, 1);
                default: return new Cell(-ring, 0);
            }
        }

        /// 농장에 그릴 칸 수: 수확한 나무 + 빈 밭 1칸
        public static int PlotCount(int farmTreeCount) => farmTreeCount + 1;

        public static List<Cell> Cells(int farmTreeCount)
        {
            var list = new List<Cell>();
            for (int i = 0; i < PlotCount(farmTreeCount); i++) list.Add(CellAt(i));
            return list;
        }
    }
}
