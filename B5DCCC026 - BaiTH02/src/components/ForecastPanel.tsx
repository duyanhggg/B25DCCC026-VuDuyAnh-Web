import type { DailyForecast, Unit } from '../types';
import { formatTemp, shortDate, weekdayLabel } from '../lib/format';
import { describeWeather } from '../lib/weather';
import { WeatherIcon } from './icons';

interface ForecastPanelProps {
  days: DailyForecast[];
  unit: Unit;
}

export function ForecastPanel({ days, unit }: ForecastPanelProps) {
  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <section className="panel forecast" aria-labelledby="forecast-heading">
      <div className="panel__head">
        <h2 id="forecast-heading">Dự báo 7 ngày</h2>
        <span className="muted">Cao nhất / thấp nhất</span>
      </div>

      <ul className="forecast-list">
        {days.map((day, index) => {
          const info = describeWeather(day.weatherCode);
          const width = Math.max(((day.max - day.min) / span) * 100, 8);
          const left = Math.min(((day.min - weekMin) / span) * 100, 100 - width);

          return (
            <li key={day.date} className="day-row">
              <div className="day-row__date">
                <span className="day-row__name">{weekdayLabel(day.date, index)}</span>
                <span className="day-row__short">{shortDate(day.date)}</span>
              </div>

              <WeatherIcon
                code={day.weatherCode}
                className="day-row__icon"
                label={`${weekdayLabel(day.date, index)}: ${info.label}`}
              />

              <div className="day-row__bar" aria-hidden="true">
                <span style={{ left: `${left}%`, width: `${width}%` }} />
              </div>

              <div className="day-row__temps">
                <span className="temp-max">{formatTemp(day.max, unit)}</span>
                <span className="temp-min">{formatTemp(day.min, unit)}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
