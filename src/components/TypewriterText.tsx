import React, { useEffect, useMemo, useRef, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  delay?: number;
  speed?: number;
  immediate?: boolean;
  showCursor?: boolean;
  className?: string;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div';
  block?: boolean;
}

function segmentGraphemes(input: string): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const SegmenterCtor = (Intl as unknown as {
      Segmenter: new (locale: string, opts: { granularity: string }) => {
        segment: (s: string) => Iterable<{ segment: string }>;
      };
    }).Segmenter;
    const segmenter = new SegmenterCtor('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(input), (item) => item.segment);
  }
  return Array.from(input);
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  delay = 0,
  speed,
  immediate = false,
  showCursor = true,
  className = '',
  as: Component = 'span',
  block = false,
}) => {
  const graphemes = useMemo(() => segmentGraphemes(text), [text]);
  const total = graphemes.length;

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const [inView, setInView] = useState<boolean>(immediate || prefersReducedMotion);
  const [count, setCount] = useState<number>(prefersReducedMotion ? total : 0);
  const [started, setStarted] = useState<boolean>(prefersReducedMotion);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setInView(true);
      setCount(total);
      setStarted(true);
      return;
    }

    if (immediate) {
      setInView(true);
      return;
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, prefersReducedMotion, total]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(total);
      return;
    }
    if (!inView) return;

    setCount(0);
    setStarted(false);

    let tickTimer: ReturnType<typeof setInterval> | undefined;
    const delayTimer = setTimeout(() => {
      setStarted(true);

      // Adaptive pacing so short labels feel crisp and long paragraphs never drag
      let intervalMs = speed ?? 20;
      let stepSize = 1;

      if (!speed) {
        if (total <= 22) {
          intervalMs = 24;
          stepSize = 1;
        } else if (total <= 65) {
          intervalMs = 16;
          stepSize = 1;
        } else if (total <= 140) {
          intervalMs = 14;
          stepSize = 2;
        } else {
          intervalMs = 12;
          stepSize = Math.max(3, Math.ceil(total / 85));
        }
      }

      tickTimer = setInterval(() => {
        setCount((prev) => {
          const next = Math.min(total, prev + stepSize);
          if (next >= total && tickTimer) {
            clearInterval(tickTimer);
          }
          return next;
        });
      }, intervalMs);
    }, delay);

    return () => {
      clearTimeout(delayTimer);
      if (tickTimer) clearInterval(tickTimer);
    };
  }, [inView, delay, speed, total, prefersReducedMotion, text]);

  const displayedText = useMemo(
    () => (count >= total ? text : graphemes.slice(0, count).join('')),
    [count, total, text, graphemes]
  );

  const isTyping = started && count < total;

  return (
    <Component
      ref={containerRef as React.RefObject<never>}
      aria-label={text}
      className={`${block ? 'grid' : 'inline-grid'} max-w-full ${className}`}
    >
      <span
        className="col-start-1 row-start-1 invisible select-none pointer-events-none"
        aria-hidden="true"
      >
        {text}
      </span>
      <span className="col-start-1 row-start-1" aria-hidden="true">
        {displayedText}
        {isTyping && showCursor && (
          <span className="inline-block w-[2px] h-[0.9em] bg-current align-middle ml-0.5 opacity-75" />
        )}
      </span>
    </Component>
  );
};
