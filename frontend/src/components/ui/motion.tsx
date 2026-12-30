import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Reveal — wraps children in the standard page/card entrance:
 * fade + 8px upward slide, 250–350ms. Pass `i` for stagger order.
 */
export function Reveal({
  children,
  className,
  i = 0,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  i?: number;
  delay?: number;
}) {
  return (
    <div
      className={cn('stagger-item', className)}
      style={{
        ['--i' as string]: i,
        animationDelay: delay !== undefined ? `${delay}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}

/**
 * CountUp — animates a number from 0 to `value` on mount (~900ms,
 * ease-out). Respects prefers-reduced-motion by rendering the final value.
 */
export function CountUp({
  value,
  duration = 900,
  className,
  suffix = '',
  prefix = '',
}: {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}) {
  const [display, setDisplay] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const started = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(Math.round(value * eased));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
