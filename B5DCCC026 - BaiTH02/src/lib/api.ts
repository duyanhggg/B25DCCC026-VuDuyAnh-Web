import type { City, WeatherSnapshot } from '../types';

const API_URL = 'https://api.open-meteo.com/v1/forecast';

interface OpenMeteoResponse {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    weather_code?: number;
    wind_speed_10m?: number;
    time?: string;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
  };
}

export class WeatherError extends Error {}

export async function fetchWeather(city: City, signal?: AbortSignal): Promise<WeatherSnapshot> {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'Asia/Ho_Chi_Minh',
    forecast_days: '7',
  });

  let response: Response;
  try {
    response = await fetch(`${API_URL}?${params.toString()}`, {
      signal: signal ?? AbortSignal.timeout(15_000),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    if (error instanceof DOMException && error.name === 'TimeoutError') {
      throw new WeatherError('Hết thời gian chờ máy chủ thời tiết. Vui lòng thử lại.');
    }
    throw new WeatherError('Không kết nối được tới Open-Meteo. Kiểm tra mạng rồi thử lại.');
  }

  if (!response.ok) {
    throw new WeatherError(`Máy chủ thời tiết trả về lỗi ${response.status}. Vui lòng thử lại.`);
  }

  let payload: OpenMeteoResponse;
  try {
    payload = (await response.json()) as OpenMeteoResponse;
  } catch {
    throw new WeatherError('Dữ liệu thời tiết không đọc được. Vui lòng thử lại.');
  }

  const current = payload.current;
  const daily = payload.daily;
  const dates = daily?.time ?? [];
  const codes = daily?.weather_code ?? [];
  const maxes = daily?.temperature_2m_max ?? [];
  const mins = daily?.temperature_2m_min ?? [];

  if (
    !current ||
    current.temperature_2m === undefined ||
    current.relative_humidity_2m === undefined ||
    current.weather_code === undefined ||
    current.wind_speed_10m === undefined ||
    !current.time ||
    dates.length === 0
  ) {
    throw new WeatherError('Dữ liệu thời tiết trả về không đầy đủ. Vui lòng thử lại.');
  }

  return {
    current: {
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      weatherCode: current.weather_code,
      windSpeed: current.wind_speed_10m,
      time: current.time,
    },
    daily: dates.map((date, index) => ({
      date,
      weatherCode: codes[index] ?? 0,
      max: maxes[index] ?? current.temperature_2m ?? 0,
      min: mins[index] ?? current.temperature_2m ?? 0,
    })),
  };
}
