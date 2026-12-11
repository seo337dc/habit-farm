// Unity 기본 저장소. 에디터·WebGL 둘 다 됨(WebGL은 브라우저 IndexedDB). 토스 SDK 전 임시 저장소이자, 토스 저장이 실패할 때의 대비용.
// 로직 테스트(.NET)에는 UnityEngine이 없어서 Unity에서만 컴파일.
#if UNITY_5_3_OR_NEWER
using System;
using UnityEngine;

namespace MiniGarden.Bridge.Storage
{
    public sealed class PlayerPrefsSaveStore : ISaveStore
    {
        public void Load(string key, Action<string> done) => done?.Invoke(PlayerPrefs.HasKey(key) ? PlayerPrefs.GetString(key) : null);

        public void Save(string key, string value, Action<bool> done)
        {
            try { PlayerPrefs.SetString(key, value); PlayerPrefs.Save(); done?.Invoke(true); }
            catch (Exception e) { Debug.LogWarning($"[Save] PlayerPrefs 저장 실패: {e.Message}"); done?.Invoke(false); }
        }

        public void Remove(string key, Action<bool> done) { PlayerPrefs.DeleteKey(key); PlayerPrefs.Save(); done?.Invoke(true); }
    }
}
#endif
