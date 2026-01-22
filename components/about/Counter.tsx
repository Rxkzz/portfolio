"use client";
import { useState, useEffect } from "react";

export function Counter({ value, loading }: { value: number; loading: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (loading) return;
    let frameId: number;
    const duration = 2000;
    const startTime = performance.now();

    const updateCount = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easeValue = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeValue * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCount);
      }
    };

    frameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(frameId);
  }, [value, loading]);

  if (loading) return <span>...</span>;
  return <span>{count}</span>;
}