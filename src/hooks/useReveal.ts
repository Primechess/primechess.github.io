import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver scroll reveal hook.
 * Honours prefers-reduced-motion and triggers only once per element.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.14
) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: Math.min(threshold, 0.04), rootMargin: '0px 0px 80px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}
