import { useEffect, useState } from "react";

/** True for a short moment after first load, so the shelf can show a skeleton. */
export function useInitialLoading(delayMs = 650): boolean {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  return loading;
}
