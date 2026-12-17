import { Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { blankCounter, dateKey, useStore } from "./state";

export function useChant(id: string) {
  const { data, update } = useStore();
  const c = data.counters[id] ?? blankCounter();
  const full = c.count >= c.target;
  const increment = () => {
    if (full || c.paused) return;
    const day = dateKey();
    update((s) => {
      const current = s.counters[id] ?? blankCounter();
      if (current.paused || current.count >= current.target) return s;
      return {
        ...s,
        counters: {
          ...s.counters,
          [id]: { ...current, count: current.count + 1 },
        },
        history: {
          ...s.history,
          [day]: { ...s.history[day], [id]: (s.history[day]?.[id] ?? 0) + 1 },
        },
      };
    });
    if (Platform.OS === "web") {
      navigator.vibrate?.(12);
    } else
      void (
        c.count + 1 === c.target
          ? Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
          : Haptics.selectionAsync()
      ).catch(() => {});
  };
  return { counter: c, full, increment };
}
