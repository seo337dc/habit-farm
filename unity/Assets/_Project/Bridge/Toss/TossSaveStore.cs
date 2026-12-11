// 토스 앱 저장소(앱인토스 Storage: setItem/getItem/removeItem, 값은 문자열).
// ⚠ SDK를 설치하기 전이라 컴파일 확인 안 됨. 웹 SDK 문서의 Storage.setItem/getItem 모양과
//   Unity SDK의 "await AIT.xxx()" 호출 방식을 기준으로 적은 것 → 설치 후 실제 메서드 이름(AIT.StorageGetItem 등)을 맞춰야 함.
//   참고: https://developers-apps-in-toss.toss.im/unity/sdk/api-storage.html
#if APPS_IN_TOSS_SDK
using System;
using AppsInToss;
using MiniGarden.Bridge.Storage;

namespace MiniGarden.Bridge.Toss
{
    public sealed class TossSaveStore : ISaveStore
    {
        public async void Load(string key, Action<string> done)
        {
            string v = null;
            try { v = await AIT.StorageGetItem(key); }
            catch (Exception e) { UnityEngine.Debug.LogWarning($"[Save] 토스 저장소 읽기 실패: {e.Message}"); }
            done?.Invoke(v);
        }

        public async void Save(string key, string value, Action<bool> done)
        {
            bool ok = true;
            try { await AIT.StorageSetItem(key, value); }
            catch (Exception e) { ok = false; UnityEngine.Debug.LogWarning($"[Save] 토스 저장소 쓰기 실패: {e.Message}"); }
            done?.Invoke(ok);
        }

        public async void Remove(string key, Action<bool> done)
        {
            bool ok = true;
            try { await AIT.StorageRemoveItem(key); }
            catch { ok = false; }
            done?.Invoke(ok);
        }
    }
}
#endif
