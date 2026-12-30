import { cn } from '@/lib/utils';

/**
 * ShiftSync logo — a sync/clock mark inside a green gradient tile.
 * Pure inline SVG, theme-aware via currentColor-friendly strokes.
 */
export function LogoMark({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ss-tile" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F3D2A" />
          <stop offset="55%" stopColor="#1B6B47" />
          <stop offset="100%" stopColor="#2E9163" />
        </linearGradient>
        <linearGradient id="ss-arrow" x1="14" y1="14" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#7CC5A0" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#ss-tile)" />
      {/* sync arc */}
      <path
        d="M35.5 12.5A15.5 15.5 0 1 0 36 24"
        stroke="url(#ss-arrow)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* arrowhead */}
      <path
        d="M33.5 8.5l3 6-6.8-.6"
        stroke="url(#ss-arrow)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* clock hands */}
      <path d="M24 17.5V24l4.5 3" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="24" r="1.8" fill="#7CC5A0" />
    </svg>
  );
}

export function Logo({
  className,
  size = 36,
  wordmark = true,
  subtitle,
}: {
  className?: string;
  size?: number;
  wordmark?: boolean;
  subtitle?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark size={size} />
      {wordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[17px] font-bold tracking-tight text-charcoal-900 dark:text-charcoal-50">
            Shift<span className="text-primary">Sync</span>
          </span>
          {subtitle && (
            <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-charcoal-400">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
