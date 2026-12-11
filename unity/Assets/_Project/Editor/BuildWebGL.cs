using System;
using System.IO;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace HabitFarm.EditorTools
{
    /// <summary>
    /// WebGL 빌드(토스 앱인토스용).
    /// 메뉴: habit farm/Build WebGL
    /// 명령줄: Unity.exe -batchmode -quit -projectPath unity -buildTarget WebGL
    ///         -executeMethod HabitFarm.EditorTools.BuildWebGL.Build -logFile build.log
    /// 결과물: unity/Builds/WebGL (git에 안 올림)
    /// </summary>
    public static class BuildWebGL
    {
        public const string MainScenePath = "Assets/_Project/Scenes/Main.unity";
        public const string OutputPath = "Builds/WebGL";

        // 시안의 연한 풀색 배경
        static readonly Color BackgroundColor = new Color(0.86f, 0.93f, 0.80f);

        [MenuItem("habit farm/Build WebGL")]
        public static void BuildFromMenu() => RunBuild(exitOnFinish: false);

        // -executeMethod 진입점. 실패하면 종료 코드 1.
        public static void Build() => RunBuild(exitOnFinish: Application.isBatchMode);

        static void RunBuild(bool exitOnFinish)
        {
            bool ok = false;
            try
            {
                EnsureMainScene();
                RegisterScene();
                ApplyWebGLSettings();

                var options = new BuildPlayerOptions
                {
                    scenes = new[] { MainScenePath },
                    locationPathName = OutputPath,
                    target = BuildTarget.WebGL,
                    targetGroup = BuildTargetGroup.WebGL,
                    options = BuildOptions.None,
                };

                BuildReport report = BuildPipeline.BuildPlayer(options);
                BuildSummary s = report.summary;
                ok = s.result == BuildResult.Succeeded;
                Debug.Log($"[BuildWebGL] 결과={s.result} 오류={s.totalErrors} 크기={s.totalSize / (1024f * 1024f):F1}MB " +
                          $"시간={s.totalTime} 출력={Path.GetFullPath(OutputPath)}");
            }
            catch (Exception e)
            {
                Debug.LogError($"[BuildWebGL] 빌드 중 예외: {e}");
                ok = false;
            }

            if (exitOnFinish && !ok)
                EditorApplication.Exit(1);
        }

        /// <summary>기본 씬이 없으면 만든다: 2D 카메라 하나와 배경색.
        /// 디버그 패널은 Play 시 자동으로 생기므로 붙이지 않는다.</summary>
        static void EnsureMainScene()
        {
            if (File.Exists(MainScenePath)) return;

            Directory.CreateDirectory(Path.GetDirectoryName(MainScenePath));
            Scene scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);

            var camGo = new GameObject("Main Camera") { tag = "MainCamera" };
            var cam = camGo.AddComponent<Camera>();
            cam.orthographic = true;
            cam.orthographicSize = 5f;
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.backgroundColor = BackgroundColor;
            camGo.transform.position = new Vector3(0f, 0f, -10f);

            EditorSceneManager.SaveScene(scene, MainScenePath);
            AssetDatabase.Refresh();
            Debug.Log($"[BuildWebGL] 기본 씬을 만들었어요: {MainScenePath}");
        }

        static void RegisterScene()
        {
            EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(MainScenePath, true) };
        }

        /// <summary>토스 웹뷰에서 압축 해제 문제가 없도록 압축을 끈다.</summary>
        static void ApplyWebGLSettings()
        {
            PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;
            PlayerSettings.WebGL.decompressionFallback = false;
        }
    }
}
