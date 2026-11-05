export type Unit = 'c' | 'f';

export interface City {
  id: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  /** Tên không dấu / cách gọi khác, dùng cho tìm kiếm. */
  aliases: string[];
}

export interface CurrentWeather {
  /** Nhiệt độ °C, luôn giữ nguyên đơn vị gốc từ API. */
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  /** Chuỗi thời gian địa phương dạng "YYYY-MM-DDTHH:mm". */
  time: string;
}

export interface DailyForecast {
  /** "YYYY-MM-DD" */
  date: string;
  weatherCode: number;
  max: number;
  min: number;
}

export interface WeatherSnapshot {
  current: CurrentWeather;
  daily: DailyForecast[];
}

export type Status = 'idle' | 'loading' | 'success' | 'error';
