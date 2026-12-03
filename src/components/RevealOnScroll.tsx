import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealOnScrollProps {
  readonly children: ReactNode;
  readonly delayMs?: number;
  readonly className?: string;
}

export function RevealOnScroll({
  children,
  delayMs = 0,
  className = '',
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      setIsVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -20px 0px',
      },
    );

    observer.observe(element);

    // Safety fallback so content never remains hidden on non-scrolling environments
    const safetyTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 900);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
