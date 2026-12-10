using MiniGarden.FruitHabit.Domain;
using MiniGarden.FruitHabit.Logic;
using UnityEngine;

namespace MiniGarden.FruitHabit.Presentation.Save
{
    /// Unity JsonUtility로 SaveData 저장 (Dictionary·DateTime은 못 써서 SaveData는 목록·"yyyy-MM-dd" 문자열만 씀)
    public sealed class JsonUtilitySaveCodec : ISaveCodec
    {
        public string ToJson(SaveData data) => JsonUtility.ToJson(data);
        public SaveData FromJson(string json) => JsonUtility.FromJson<SaveData>(json);
    }
}
