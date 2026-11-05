import type { City, Unit, WeatherSnapshot } from '../types';
import { formatTemp, formatUpdatedAt, formatWind } from '../lib/format';
import { describeWeather } from '../lib/weather';
import { ClockIcon, DropletIcon, StarIcon, WeatherIcon, WindIcon } from './icons';

interface CurrentWeatherPanelProps {
  city: City;
  snapshot: WeatherSnapshot;
  unit: Unit;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function CurrentWeatherPanel({
  city,
  snapshot,
  unit,
  isFavorite,
  onToggleFavorite,
}: CurrentWeatherPanelProps) {
  const { current } = snapshot;
  const info = describeWeather(current.weatherCode);
  const updated = formatUpdatedAt(current.time);
  const unitLabel = unit === 'c' ? 'C' : 'F';

  return (
    <section className="panel current" aria-labelledby="current-heading">
      <div className="current__top">
        <div>
          <p className="eyebrow">Thời tiết hiện tại</p>
          <h2 id="current-heading" className="current__city">
            {city.name}
          </h2>
          <p className="current__region">{city.region}</p>
        </div>
        <button
          type="button"
          className={`fav-btn fav-btn--lg${isFavorite ? ' is-active' : ''}`}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Bỏ ${city.name} khỏi danh sách yêu thích`
              : `Thêm ${city.name} vào danh sách yêu thích`
          }
          title={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}
          onClick={onToggleFavorite}
        >
          <StarIcon filled={isFavorite} />
        </button>
      </div>

      <div className="current__body">
        <WeatherIcon code={current.weatherCode} className="current__icon" />
        <div>
          <p className="current__temp" aria-label={`Nhiệt độ ${formatTemp(current.temperature, unit)}${unitLabel}`}>
            {formatTemp(current.temperature, unit)}
            <span className="current__unit">{unitLabel}</span>
          </p>
          <p className="current__desc">{info.label}</p>
        </div>
      </div>

      <dl className="meta-grid">
        <div className="meta">
          <dt>
            <DropletIcon /> Độ ẩm
          </dt>
          <dd>{Math.round(current.humidity)}%</dd>
        </div>
        <div className="meta">
          <dt>
            <WindIcon /> Tốc độ gió
          </dt>
          <dd>{formatWind(current.windSpeed)}</dd>
        </div>
        <div className="meta">
          <dt>
            <ClockIcon /> Cập nhật lúc
          </dt>
          <dd>
            {updated.time} <span className="meta__date">· {updated.date}</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
