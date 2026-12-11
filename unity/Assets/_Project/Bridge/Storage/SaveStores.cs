using System;
using System.Collections.Generic;

namespace MiniGarden.Bridge.Storage
{
    /// 문자열 하나를 키로 저장하는 저장소. 토스 Storage(setItem/getItem)가 비동기라 콜백 모양으로 맞춤.
    /// 구현: MemorySaveStore(테스트·에디터), PlayerPrefsSaveStore(Unity, WebGL에서는 IndexedDB), TossSaveStore(토스 앱, SDK 설치 후).
    public interface ISaveStore
    {
        /// 값이 없으면 null
        void Load(string key, Action<string> done);
        void Save(string key, string value, Action<bool> done);
        void Remove(string key, Action<bool> done);
    }

    /// 메모리 저장소 (테스트용). FailNext를 켜면 다음 저장이 실패한 것처럼 동작.
    public sealed class MemorySaveStore : ISaveStore
    {
        public readonly Dictionary<string, string> Items = new Dictionary<string, string>();
        public bool FailNext;
        public int SaveCount;

        public void Load(string key, Action<string> done) => done?.Invoke(Items.TryGetValue(key, out var v) ? v : null);

        public void Save(string key, string value, Action<bool> done)
        {
            if (FailNext) { FailNext = false; done?.Invoke(false); return; }
            Items[key] = value; SaveCount++; done?.Invoke(true);
        }

        public void Remove(string key, Action<bool> done) { Items.Remove(key); done?.Invoke(true); }
    }
}
