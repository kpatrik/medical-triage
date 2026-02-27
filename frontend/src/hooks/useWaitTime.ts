import { useState, useEffect } from 'react';

export function useWaitTime() {
  const [minutes, setMinutes] = useState(12);

  useEffect(() => {
    const interval = setInterval(() => {
      setMinutes((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(5, Math.min(45, prev + delta));
      });
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  if (minutes < 60) return `${minutes} min${minutes !== 1 ? 's' : ''}`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}
