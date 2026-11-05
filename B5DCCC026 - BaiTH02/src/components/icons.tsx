import type { ReactNode } from 'react';
import { describeWeather, type WeatherGroup } from '../lib/weather';

const COLORS = {
  sun: '#f59e0b',
  cloud: '#94a3b8',
  cloudLight: '#bccbdc',
  rain: '#2563eb',
  snow: '#60a5fa',
} as const;

interface SunProps {
  cx: number;
  cy: number;
  r: number;
  rayCount: number;
  inner: number;
  outer: number;
}

function Sun({ cx, cy, r, rayCount, inner, outer }: SunProps) {
  const rays = Array.from({ length: rayCount }, (_, index) => {
    const angle = (index * 2 * Math.PI) / rayCount - Math.PI / 2;
    return {
      x1: cx + Math.cos(angle) * inner,
      y1: cy + Math.sin(angle) * inner,
      x2: cx + Math.cos(angle) * outer,
      y2: cy + Math.sin(angle) * outer,
    };
  });

  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={COLORS.sun} />
      <g stroke={COLORS.sun} strokeWidth={1.7} strokeLinecap="round">
        {rays.map((ray, index) => (
          <line key={index} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />
        ))}
      </g>
    </g>
  );
}

interface CloudProps {
  x?: number;
  y?: number;
  scale?: number;
  fill: string;
  opacity?: number;
}

/** Mây dạng silhouette: các hình tròn + thanh bo góc cùng màu, không viền. */
function Cloud({ x = 0, y = 0, scale = 1, fill, opacity = 1 }: CloudProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill} opacity={opacity}>
      <circle cx="9" cy="11" r="3.6" />
      <circle cx="14" cy="10" r="4.6" />
      <circle cx="17.6" cy="12.6" r="2.9" />
      <rect x="6.4" y="12.4" width="12.6" height="4.4" rx="2.2" />
    </g>
  );
}

function groupShape(group: WeatherGroup): ReactNode {
  switch (group) {
    case 'clear':
      return <Sun cx={12} cy={12} r={4.3} rayCount={8} inner={6.6} outer={9.1} />;

    case 'partly':
      return (
        <>
          <Sun cx={16.2} cy={7.4} r={3.1} rayCount={7} inner={4.5} outer={6.2} />
          <Cloud x={-2.2} y={3.4} scale={0.96} fill={COLORS.cloudLight} />
        </>
      );

    case 'cloudy':
      return (
        <>
          <Cloud x={-3} y={-1.6} scale={0.78} fill={COLORS.cloudLight} />
          <Cloud x={-0.6} y={2.4} scale={0.94} fill={COLORS.cloud} />
        </>
      );

    case 'fog':
      return (
        <>
          <Cloud x={-1.6} y={-2.6} scale={0.92} fill={COLORS.cloudLight} />
          <g stroke={COLORS.cloud} strokeWidth={1.7} strokeLinecap="round">
            <line x1="5.2" y1="16.8" x2="18.8" y2="16.8" />
            <line x1="6.4" y1="19.4" x2="18.2" y2="19.4" opacity="0.8" />
            <line x1="7.6" y1="22" x2="17.4" y2="22" opacity="0.55" />
          </g>
        </>
      );

    case 'drizzle':
      return (
        <>
          <Cloud x={-1.4} y={-2.2} scale={0.93} fill={COLORS.cloudLight} />
          <g stroke={COLORS.rain} strokeWidth={1.9} strokeLinecap="round">
            <line x1="9.4" y1="16.6" x2="8.8" y2="19.6" />
            <line x1="14.2" y1="16.6" x2="13.6" y2="19.6" />
          </g>
        </>
      );

    case 'rain':
      return (
        <>
          <Cloud x={-1.2} y={-3} scale={0.94} fill={COLORS.cloudLight} />
          <g stroke={COLORS.rain} strokeWidth={2.1} strokeLinecap="round">
            <line x1="8.4" y1="15.8" x2="7.2" y2="20.4" />
            <line x1="12.4" y1="15.8" x2="11.2" y2="20.4" />
            <line x1="16.4" y1="15.8" x2="15.2" y2="20.4" />
          </g>
        </>
      );

    case 'snow':
      return (
        <>
          <Cloud x={-1.2} y={-3.4} scale={0.94} fill={COLORS.cloudLight} />
          <g stroke={COLORS.snow} strokeWidth={1.6} strokeLinecap="round">
            {[8.6, 13, 17.4].map((cx, index) => {
              const cy = 19 + index * 0.3;
              return (
                <g key={cx}>
                  <line x1={cx - 1.7} y1={cy} x2={cx + 1.7} y2={cy} />
                  <line x1={cx} y1={cy - 1.7} x2={cx} y2={cy + 1.7} />
                </g>
              );
            })}
          </g>
        </>
      );

    case 'thunder':
      return (
        <>
          <Cloud x={-1.4} y={-4} scale={0.92} fill={COLORS.cloud} />
          <path d="M13.2 12.6 9.4 18.2h2.6l-1 2.4 4.4-5.6h-2.6z" fill={COLORS.sun} />
        </>
      );

    default:
      return <Cloud x={-1} y={1} fill={COLORS.cloudLight} />;
  }
}

interface WeatherIconProps {
  code: number;
  className?: string;
  size?: number;
  label?: string;
}

export function WeatherIcon({ code, className, size, label }: WeatherIconProps) {
  const info = describeWeather(code);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={label ?? info.label}
      focusable="false"
    >
      {groupShape(info.group)}
    </svg>
  );
}

export function BrandMark() {
  return (
    <span className="brand__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff">
        <circle cx="9.6" cy="8" r="3.4" />
        <circle cx="8.4" cy="15.2" r="3" fillOpacity="0.92" />
        <circle cx="12.8" cy="14.2" r="3.9" fillOpacity="0.92" />
        <circle cx="16.8" cy="16" r="2.5" fillOpacity="0.92" />
        <rect x="5.6" y="15.6" width="11.4" height="4" rx="2" fillOpacity="0.92" />
      </svg>
    </span>
  );
}

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" {...strokeProps}>
      <circle cx="11" cy="11" r="6.5" />
      <line x1="16" y1="16" x2="21" y2="21" />
    </svg>
  );
}

export function StarIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinejoin="round"
    >
      <path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8z" />
    </svg>
  );
}

export function DropletIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" {...strokeProps}>
      <path d="M12 3.2s6 6 6 10a6 6 0 0 1-12 0c0-4 6-10 6-10z" />
    </svg>
  );
}

export function WindIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" {...strokeProps}>
      <path d="M3 8h11a3 3 0 1 0-3-3" />
      <path d="M3 12h15a3 3 0 1 1-3 3" />
      <path d="M3 16h8" />
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" {...strokeProps}>
      <circle cx="12" cy="12" r="8.5" />
      <polyline points="12 7.5 12 12 15.2 14" />
    </svg>
  );
}

export function RefreshIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" {...strokeProps}>
      <path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1" />
      <polyline points="20.5 4.4 20.5 9.2 15.7 9.2" />
    </svg>
  );
}

export function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" width="56" height="56" aria-hidden="true" {...strokeProps} strokeWidth={1.6}>
      <path d="M12 4.2 21 20H3z" />
      <line x1="12" y1="9.6" x2="12" y2="14.4" />
      <line x1="12" y1="17.2" x2="12" y2="17.3" />
    </svg>
  );
}
