using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEngine;

namespace ZKBrain.Unity
{
    /// <summary>
    /// Unity 3-Table Session Recorder & Cognitive SNR Helper (aligned with SSOT events.csv + meta.json).
    /// </summary>
    public class ZKBrainUnityRecorder : MonoBehaviour
    {
        private bool isRecording = false;
        private long startUnixMs = 0;
        private readonly List<string> bandRows = new List<string>();
        private readonly List<string> rawRows = new List<string>();
        private readonly List<string> eventRows = new List<string>();

        public bool IsRecording => isRecording;

        public void StartRecording(bool includeBaseline = true)
        {
            startUnixMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            isRecording = true;
            rawRows.Clear();
            bandRows.Clear();
            eventRows.Clear();

            rawRows.Add("timestamp_ms,raw_uv");
            bandRows.Add("timestamp_ms,signal,attention,meditation,delta,theta,low_alpha,high_alpha,low_beta,high_beta,low_gamma,mid_gamma");
            eventRows.Add("timestamp_ms,event_type,event_name,event_code,extra");
            eventRows.Add("0,lifecycle,recording_start,1,{}");
            if (includeBaseline)
            {
                eventRows.Add("0,baseline,resting_start,51,{}");
            }
        }

        public void RecordSample(int attention, int meditation, int signalQuality, int rawUv, ZKBrainBleBridge.BrainWaveBands w)
        {
            if (!isRecording) return;
            long relMs = Math.Max(0, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - startUnixMs);
            rawRows.Add($"{relMs},{rawUv}");
            bandRows.Add($"{relMs},{signalQuality},{attention},{meditation},{w.delta},{w.theta},{w.lowAlpha},{w.highAlpha},{w.lowBeta},{w.highBeta},{w.lowGamma},{w.middleGamma}");
        }

        public void MarkEvent(string eventName, int eventCode)
        {
            if (!isRecording) return;
            long relMs = Math.Max(0, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - startUnixMs);
            eventRows.Add($"{relMs},marker,{eventName},{eventCode},{{}}");
        }

        public string FinishAndSave(string folderPath = null)
        {
            isRecording = false;
            string outDir = string.IsNullOrEmpty(folderPath)
                ? Path.Combine(Application.persistentDataPath, $"zk_session_{startUnixMs}")
                : folderPath;
            Directory.CreateDirectory(outDir);

            long durSec = Math.Max(1, bandRows.Count - 1);
            eventRows.Add("30000,baseline,resting_end,52,{}");
            eventRows.Add($"{durSec * 1000},lifecycle,recording_end,9,{{}}");

            File.WriteAllLines(Path.Combine(outDir, "eeg_raw.csv"), rawRows, Encoding.UTF8);
            File.WriteAllLines(Path.Combine(outDir, "eeg_bands.csv"), bandRows, Encoding.UTF8);
            File.WriteAllLines(Path.Combine(outDir, "events.csv"), eventRows, Encoding.UTF8);
            string meta = $"{{\"session_id\":\"unity_{startUnixMs}\",\"duration_seconds\":{durSec},\"sample_rate\":256,\"eeg_unit\":\"uV\"}}";
            File.WriteAllText(Path.Combine(outDir, "meta.json"), meta, Encoding.UTF8);
            return outDir;
        }
    }
}
