import type { City } from '../types';
import { CITIES } from '../data/cities';
import { StarIcon } from './icons';

interface CityListProps {
  cities: City[];
  selectedId: string | null;
  favorites: string[];
  query: string;
  onSelect: (city: City) => void;
  onToggleFavorite: (cityId: string) => void;
}

export function CityList({
  cities,
  selectedId,
  favorites,
  query,
  onSelect,
  onToggleFavorite,
}: CityListProps) {
  return (
    <section className="panel city-panel" aria-labelledby="city-heading">
      <div className="panel__head">
        <h2 id="city-heading">Thành phố</h2>
        <span className="badge">
          {cities.length}/{CITIES.length}
        </span>
      </div>

      {cities.length === 0 ? (
        <p className="city-empty">
          Không tìm thấy thành phố nào khớp với “{query}”. Thử “ha noi”, “da lat” hoặc xoá ô tìm
          kiếm.
        </p>
      ) : (
        <ul className="city-list">
          {cities.map((city) => {
            const isSelected = city.id === selectedId;
            const isFavorite = favorites.includes(city.id);
            return (
              <li key={city.id} className={`city-row${isSelected ? ' is-selected' : ''}`}>
                <button
                  type="button"
                  className="city-select"
                  aria-pressed={isSelected}
                  onClick={() => onSelect(city)}
                >
                  <span className="city-select__mark" aria-hidden="true" />
                  <span className="city-select__text">
                    <span className="city-select__name">{city.name}</span>
                    <span className="city-select__region">{city.region}</span>
                  </span>
                </button>
                <button
                  type="button"
                  className={`fav-btn${isFavorite ? ' is-active' : ''}`}
                  aria-pressed={isFavorite}
                  aria-label={
                    isFavorite
                      ? `Bỏ ${city.name} khỏi danh sách yêu thích`
                      : `Thêm ${city.name} vào danh sách yêu thích`
                  }
                  title={isFavorite ? 'Bỏ yêu thích' : 'Yêu thích'}
                  onClick={() => onToggleFavorite(city.id)}
                >
                  <StarIcon filled={isFavorite} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
