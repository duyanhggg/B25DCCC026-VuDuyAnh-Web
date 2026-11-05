import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchWeather, WeatherError } from '../lib/api';
import type { City, Status, WeatherSnapshot } from '../types';

interface WeatherState {
  status: Status;
  data: WeatherSnapshot | null;
  error: string | null;
}

const EMPTY_STATE: WeatherState = { status: 'idle', data: null, error: null };

export function useWeather(city: City | null) {
  const [state, setState] = useState<WeatherState>(EMPTY_STATE);
  const cache = useRef(new Map<string, WeatherSnapshot>());
  const latestRequest = useRef(0);

  const load = useCallback(async (target: City, force = false) => {
    const cached = cache.current.get(target.id);
    if (cached && !force) {
      setState({ status: 'success', data: cached, error: null });
      return;
    }

    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;
    setState({ status: 'loading', data: null, error: null });

    try {
      const snapshot = await fetchWeather(target);
      if (latestRequest.current !== requestId) return;
      cache.current.set(target.id, snapshot);
      setState({ status: 'success', data: snapshot, error: null });
    } catch (error) {
      if (latestRequest.current !== requestId) return;
      setState({
        status: 'error',
        data: null,
        error:
          error instanceof WeatherError
            ? error.message
            : 'Không tải được dữ liệu thời tiết. Vui lòng thử lại.',
      });
    }
  }, []);

  useEffect(() => {
    if (!city) {
      latestRequest.current += 1;
      setState(EMPTY_STATE);
      return;
    }
    void load(city);
  }, [city, load]);

  /** Gọi lại API cho thành phố đang chọn (bỏ qua cache). */
  const retry = useCallback(() => {
    if (city) void load(city, true);
  }, [city, load]);

  return { ...state, retry };
}
