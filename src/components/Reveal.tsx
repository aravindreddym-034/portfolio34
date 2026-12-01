'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal = ({ 
  children, 
  className = '',
  delay = 0
}: RevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (delay > 0) {
            timer = setTimeout(() => {
              setIsVisible(true);
            }, delay * 1000);
          } else {
            setIsVisible(true);
          }
          observer.disconnect();
        }
      },
      { threshold: 0.02 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    const fallbackTimer = setTimeout(() => setIsVisible(true), (delay + 0.45) * 1000);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
      clearTimeout(fallbackTimer);
    };
  }, [delay]);

  return (
    <div 
      ref={ref}
      className={`${className} transition-opacity duration-350 ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {children}
    </div>
  );
};
