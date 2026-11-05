import type { Unit } from '../types';

interface UnitToggleProps {
  unit: Unit;
  onChange: (unit: Unit) => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="unit-toggle" role="group" aria-label="Đơn vị nhiệt độ">
      <button
        type="button"
        className={unit === 'c' ? 'is-active' : undefined}
        aria-pressed={unit === 'c'}
        onClick={() => onChange('c')}
      >
        °C
      </button>
      <button
        type="button"
        className={unit === 'f' ? 'is-active' : undefined}
        aria-pressed={unit === 'f'}
        onClick={() => onChange('f')}
      >
        °F
      </button>
    </div>
  );
}
