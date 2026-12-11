export const APP_LANG_KEY: string = 'appLang';

AppStorage.setOrCreate<string>(APP_LANG_KEY, 'en');

export function toggleAppLang(current: string): string {
  const next: string = current === 'zh' ? 'en' : 'zh';
  AppStorage.setOrCreate<string>(APP_LANG_KEY, next);
  return next;
}

export function t(lang: string, zh: string, en: string): string {
  return lang === 'en' ? en : zh;
}
