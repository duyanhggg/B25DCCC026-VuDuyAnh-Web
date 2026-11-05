import type { Unit } from '../types';

const WEEKDAYS = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy',
];

export function convertTemp(celsius: number, unit: Unit): number {
  return unit === 'f' ? (celsius * 9) / 5 + 32 : celsius;
}

export function formatTemp(celsius: number, unit: Unit): string {
  return `${Math.round(convertTemp(celsius, unit))}°`;
}

export function formatWind(kmh: number): string {
  return `${kmh.toFixed(1)} km/h`;
}

/** API trả về giờ địa phương dạng "YYYY-MM-DDTHH:mm". */
export function formatUpdatedAt(localIso: string): { time: string; date: string } {
  const [datePart = '', timePart = ''] = localIso.split('T');
  const [year = '', month = '', day = ''] = datePart.split('-');
  return {
    time: timePart.slice(0, 5),
    date: `${day}/${month}/${year}`,
  };
}

export function weekdayLabel(dateStr: string, index: number): string {
  if (index === 0) return 'Hôm nay';
  const [year, month, day] = dateStr.split('-').map(Number);
  if (!year || !month || !day) return dateStr;
  return WEEKDAYS[new Date(year, month - 1, day).getDay()] ?? dateStr;
}

export function shortDate(dateStr: string): string {
  const [, month = '', day = ''] = dateStr.split('-');
  return `${day}/${month}`;
}
