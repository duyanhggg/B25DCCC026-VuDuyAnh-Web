import { AlertIcon, RefreshIcon } from './icons';

interface ErrorStateProps {
  message: string | null;
  cityName?: string;
  onRetry: () => void;
}

export function ErrorState({ message, cityName, onRetry }: ErrorStateProps) {
  return (
    <section className="panel state state--error" role="alert">
      <span className="state__icon">
        <AlertIcon />
      </span>
      <h2>Không tải được thời tiết{cityName ? ` của ${cityName}` : ''}</h2>
      <p>{message ?? 'Đã xảy ra lỗi khi gọi Open-Meteo. Vui lòng thử lại.'}</p>
      <button type="button" className="btn-primary" onClick={onRetry}>
        <RefreshIcon />
        Thử lại
      </button>
    </section>
  );
}
