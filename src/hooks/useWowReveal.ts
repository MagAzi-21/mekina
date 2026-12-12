import { useEffect, useRef, useState } from 'react';

interface UseWowRevealOptions {
  animation?: string;
  delay?: string;
}

export function useWowReveal<T extends HTMLElement = HTMLDivElement>({
  animation = 'fadeInUp',
  delay = '0.1s',
}: UseWowRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  const className = isVisible ? `animated ${animation}` : '';
  const style: React.CSSProperties = {
    visibility: isVisible ? 'visible' : 'hidden',
    animationDelay: delay,
  };

  return { ref, className, style };
}
