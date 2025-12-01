// src/hooks/useIdleTimer.js
import { useEffect, useRef } from 'react';

const events = ['mousemove', 'mousedown', 'keypress', 'touchstart', 'scroll'];

export default function useIdleTimer({ timeout = 30 * 60 * 1000, onIdle }) {
  const timer = useRef(null);

  useEffect(() => {
    const reset = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => onIdle && onIdle(), timeout);
    };

    events.forEach(e => window.addEventListener(e, reset));
    reset();
    return () => {
      events.forEach(e => window.removeEventListener(e, reset));
      if (timer.current) clearTimeout(timer.current);
    };
  }, [timeout, onIdle]);
}
