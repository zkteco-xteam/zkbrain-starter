using System;

namespace ZKBrain.Unity
{
    /// <summary>
    /// Supported UI display languages for ZKBrain Unity Console.
    /// </summary>
    public enum ZKBrainLanguage
    {
        Zh,
        En
    }

    /// <summary>
    /// Lightweight runtime bilingual (ZH / EN) localization manager.
    /// </summary>
    public static class ZKBrainI18n
    {
        private static ZKBrainLanguage _current = ZKBrainLanguage.Zh;

        public static ZKBrainLanguage Current
        {
            get => _current;
            set
            {
                if (_current != value)
                {
                    _current = value;
                    OnLanguageChanged?.Invoke(_current);
                }
            }
        }

        public static event Action<ZKBrainLanguage> OnLanguageChanged;

        public static void Toggle()
        {
            Current = (_current == ZKBrainLanguage.Zh) ? ZKBrainLanguage.En : ZKBrainLanguage.Zh;
        }

        public static string T(string zh, string en)
        {
            return (_current == ZKBrainLanguage.Zh) ? zh : en;
        }

        public static string SwitchButtonLabel => (_current == ZKBrainLanguage.Zh) ? "EN" : "中文";
    }
}
