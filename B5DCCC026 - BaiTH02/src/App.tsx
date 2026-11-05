import { useCallback, useEffect, useMemo, useState } from 'react';
import { CITIES } from './data/cities';
import { useWeather } from './hooks/useWeather';
import { normalizeText } from './lib/text';
import { readStored, writeStored } from './lib/storage';
import { themeForCode } from './lib/weather';
import type { City, Unit } from './types';
import { BrandMark } from './components/icons';
import { CityList } from './components/CityList';
import { CurrentWeatherPanel } from './components/CurrentWeatherPanel';
import { EmptyState } from './components/EmptyState';
import { ErrorState } from './components/ErrorState';
import { ForecastPanel } from './components/ForecastPanel';
import { LoadingState } from './components/LoadingState';
import { SearchBar } from './components/SearchBar';
import { UnitToggle } from './components/UnitToggle';

const FAVORITES_KEY = 'weather-vn:favorites';
const UNIT_KEY = 'weather-vn:unit';

const CITY_IDS = new Set(CITIES.map((city) => city.id));

function readFavorites(): string[] {
  const stored = readStored<unknown>(FAVORITES_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.filter((id): id is string => typeof id === 'string' && CITY_IDS.has(id));
}

function readUnit(): Unit {
  return readStored<string>(UNIT_KEY, 'c') === 'f' ? 'f' : 'c';
}

function App() {
  const [selected, setSelected] = useState<City | null>(null);
  const [unit, setUnit] = useState<Unit>(readUnit);
  const [favorites, setFavorites] = useState<string[]>(readFavorites);
  const [query, setQuery] = useState('');

  const { status, data, error, retry } = useWeather(selected);

  useEffect(() => {
    writeStored(UNIT_KEY, unit);
  }, [unit]);

  useEffect(() => {
    writeStored(FAVORITES_KEY, favorites);
  }, [favorites]);

  const visibleCities = useMemo(() => {
    const needle = normalizeText(query);
    const matches = CITIES.filter((city) => {
      if (needle === '') return true;
      return [city.name, city.region, ...city.aliases]
        .map(normalizeText)
        .some((value) => value.includes(needle));
    });
    // Yêu thích lên đầu; sort ổn định nên thứ tự gốc được giữ nguyên.
    return [...matches].sort(
      (a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)),
    );
  }, [query, favorites]);

  const toggleFavorite = useCallback((cityId: string) => {
    setFavorites((previous) =>
      previous.includes(cityId)
        ? previous.filter((id) => id !== cityId)
        : [...previous, cityId],
    );
  }, []);

  const theme = status === 'success' && data ? themeForCode(data.current.weatherCode) : 'neutral';
  const isSelectedFavorite = selected ? favorites.includes(selected.id) : false;

  return (
    <div className={`app theme-${theme}`}>
      <div className="shell">
        <header className="topbar">
          <div className="brand">
            <BrandMark />
            <div>
              <h1>Thời tiết Việt Nam</h1>
              <p>8 thành phố · Dữ liệu Open-Meteo</p>
            </div>
          </div>

          <div className="topbar__controls">
            <SearchBar value={query} onChange={setQuery} />
            <UnitToggle unit={unit} onChange={setUnit} />
          </div>
        </header>

        <main className="layout">
          <CityList
            cities={visibleCities}
            selectedId={selected?.id ?? null}
            favorites={favorites}
            query={query}
            onSelect={setSelected}
            onToggleFavorite={toggleFavorite}
          />

          <div className="panel-stack">
            {status === 'idle' && <EmptyState />}

            {status === 'loading' && <LoadingState cityName={selected?.name} />}

            {status === 'error' && (
              <ErrorState message={error} cityName={selected?.name} onRetry={retry} />
            )}

            {status === 'success' && data && selected && (
              <>
                <CurrentWeatherPanel
                  city={selected}
                  snapshot={data}
                  unit={unit}
                  isFavorite={isSelectedFavorite}
                  onToggleFavorite={() => toggleFavorite(selected.id)}
                />
                <ForecastPanel days={data.daily} unit={unit} />
              </>
            )}
          </div>
        </main>

        <footer className="footer">
          Nguồn dữ liệu: Open-Meteo (miễn phí, không cần API key) · Giờ địa phương GMT+7 · Bấm ★ để
          ghim thành phố yêu thích
        </footer>
      </div>
    </div>
  );
}

export default App;
