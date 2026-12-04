// 토스 공식 Unity SDK(apps-in-toss-unity-sdk, namespace AppsInToss) 사용.
// 광고 호출용 .jslib를 직접 만들 필요 없음. 에디터에서는 SDK가 "[AIT Mock]" 로그만 찍으므로
// 에디터/테스트에서는 MockRewardAdService를 쓰고, 실제 광고는 WebGL 빌드 → 토스 앱(QR 테스트)에서 확인.
// ⚠ SDK를 설치하기 전이라 컴파일 확인 안 됨. 아래 AIT 호출 모양은 공식 문서 예시 기준이며, 설치 후 시그니처 맞춰야 함.
#if APPS_IN_TOSS_SDK
using System;
using System.Collections.Generic;
using AppsInToss;
using MiniGarden.Bridge.Ads;

namespace MiniGarden.Bridge.Toss
{
    public sealed class TossRewardAdService : IRewardAdService
    {
        // 앱인토스 콘솔에서 발급받은 광고 그룹 ID (보상형)
        readonly Dictionary<RewardAdType, string> adGroupIds;
        readonly HashSet<RewardAdType> loaded = new HashSet<RewardAdType>();

        public TossRewardAdService(Dictionary<RewardAdType, string> adGroupIds)
        {
            this.adGroupIds = adGroupIds;
        }

        public bool IsReady(RewardAdType type) => loaded.Contains(type);

        public void Preload(RewardAdType type)
        {
            loaded.Remove(type);
            AIT.GoogleAdMobLoadAppsInTossAdMob(
                options: new LoadAdMobOptions { AdGroupId = adGroupIds[type] },
                onEvent: e => { if (e.Type == "loaded") loaded.Add(type); },
                onError: _ => loaded.Remove(type));
        }

        public void Show(RewardAdType type, Action<AdOutcome> onDone)
        {
            if (!loaded.Contains(type)) { onDone?.Invoke(AdOutcome.Failed); Preload(type); return; }
            loaded.Remove(type);

            bool earned = false, finished = false;
            void Finish(AdOutcome o) { if (finished) return; finished = true; onDone?.Invoke(o); }

            AIT.GoogleAdMobShowAppsInTossAdMob(
                options: new ShowAdMobOptions { AdGroupId = adGroupIds[type] },
                onEvent: e =>
                {
                    // 보상은 userEarnedReward에서만. dismissed만으로는 끝까지 본 게 아님.
                    if (e.Type == "userEarnedReward") earned = true;
                    else if (e.Type == "dismissed") Finish(earned ? AdOutcome.Rewarded : AdOutcome.Dismissed);
                    else if (e.Type == "failedToShow") Finish(AdOutcome.Failed);
                },
                onError: _ => Finish(AdOutcome.Failed));
        }
    }
}
#endif
