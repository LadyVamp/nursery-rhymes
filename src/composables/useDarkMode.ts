import { ref, watch } from 'vue';
import { LocalStorageHandler } from '@/utils/LocalStorageHandler';

export function useDarkMode() {
  const isDarkMode = ref(LocalStorageHandler.getItem('darkModeNR') ?? false);

  watch(isDarkMode, (newValue) => {
    LocalStorageHandler.setItem('darkModeNR', newValue);
  });

  return { isDarkMode };
}
