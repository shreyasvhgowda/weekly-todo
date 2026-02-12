import { useState, useEffect } from "react";

function getBuildId(): string {
  const meta = document.querySelector(
    'meta[name="build-id"]'
  ) as HTMLMetaElement | null;

  return meta?.content ?? "unknown";
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {

  const buildId = getBuildId();
  const storedBuildId = localStorage.getItem("__build_id__");

  const isNewServer = storedBuildId !== buildId;

  const [value, setValue] = useState<T>(() => {
    // 🆕 Server restarted → fresh UI
    if (isNewServer) {
      localStorage.setItem("__build_id__", buildId);
      return initialValue;
    }

    // 🔁 Same server → restore state
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  // 🔄 Persist changes
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
