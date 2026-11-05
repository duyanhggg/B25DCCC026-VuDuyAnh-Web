export type WeatherGroup =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunder';

export interface WeatherInfo {
  label: string;
  group: WeatherGroup;
}

const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { label: 'Trời quang', group: 'clear' },
  1: { label: 'Ít mây', group: 'partly' },
  2: { label: 'Mây rải rác', group: 'partly' },
  3: { label: 'Nhiều mây', group: 'cloudy' },
  45: { label: 'Sương mù', group: 'fog' },
  48: { label: 'Sương mù giá', group: 'fog' },
  51: { label: 'Mưa phùn nhẹ', group: 'drizzle' },
  53: { label: 'Mưa phùn', group: 'drizzle' },
  55: { label: 'Mưa phùn dày', group: 'drizzle' },
  56: { label: 'Mưa phùn lạnh', group: 'drizzle' },
  57: { label: 'Mưa phùn lạnh dày', group: 'drizzle' },
  61: { label: 'Mưa nhỏ', group: 'rain' },
  63: { label: 'Mưa vừa', group: 'rain' },
  65: { label: 'Mưa to', group: 'rain' },
  66: { label: 'Mưa lạnh', group: 'rain' },
  67: { label: 'Mưa lạnh to', group: 'rain' },
  71: { label: 'Tuyết nhẹ', group: 'snow' },
  73: { label: 'Tuyết vừa', group: 'snow' },
  75: { label: 'Tuyết dày', group: 'snow' },
  77: { label: 'Hạt tuyết', group: 'snow' },
  80: { label: 'Mưa rào nhẹ', group: 'rain' },
  81: { label: 'Mưa rào vừa', group: 'rain' },
  82: { label: 'Mưa rào lớn', group: 'rain' },
  85: { label: 'Mưa tuyết nhẹ', group: 'snow' },
  86: { label: 'Mưa tuyết lớn', group: 'snow' },
  95: { label: 'Dông', group: 'thunder' },
  96: { label: 'Dông kèm mưa đá', group: 'thunder' },
  99: { label: 'Dông kèm mưa đá lớn', group: 'thunder' },
};

export function describeWeather(code: number): WeatherInfo {
  return WEATHER_CODES[code] ?? { label: 'Không xác định', group: 'cloudy' };
}

/** Nhóm thời tiết dùng để đổi màu nền ứng dụng. */
export function themeForCode(code: number): WeatherGroup {
  return describeWeather(code).group;
}
