import { SearchIcon } from './icons';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search">
      <span className="search__icon" aria-hidden="true">
        <SearchIcon />
      </span>
      <input
        type="search"
        className="search__input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Tìm thành phố (vd: da nang)"
        aria-label="Tìm thành phố, không phân biệt dấu"
        autoComplete="off"
        spellCheck={false}
      />
      {value !== '' && (
        <button
          type="button"
          className="search__clear"
          onClick={() => onChange('')}
          aria-label="Xoá nội dung tìm kiếm"
        >
          ×
        </button>
      )}
    </div>
  );
}
