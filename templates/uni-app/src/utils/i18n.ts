import { computed, ref } from 'vue';

export type Lang = 'zh' | 'en';

const STORAGE_KEY = 'zkbrain_uniapp_lang';

function loadInitialLang(): Lang {
  try {
    if (typeof uni !== 'undefined' && typeof uni.getStorageSync === 'function') {
      const saved = uni.getStorageSync(STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') {
        return saved;
      }
    }
  } catch (_) {
    // Fallback to default language when storage is unavailable
  }
  return 'zh';
}

export const lang = ref<Lang>(loadInitialLang());
export const isZh = computed(() => lang.value === 'zh');

export function toggleLang(): void {
  const next: Lang = lang.value === 'zh' ? 'en' : 'zh';
  lang.value = next;
  try {
    if (typeof uni !== 'undefined' && typeof uni.setStorageSync === 'function') {
      uni.setStorageSync(STORAGE_KEY, next);
    }
  } catch (_) {
    // Ignore storage persistence errors
  }
}

export function t(zh: string, en: string): string {
  return lang.value === 'zh' ? zh : en;
}
