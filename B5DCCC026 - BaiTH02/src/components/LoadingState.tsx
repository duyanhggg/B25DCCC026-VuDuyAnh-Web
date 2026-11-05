interface LoadingStateProps {
  cityName?: string;
}

export function LoadingState({ cityName }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite">
      <p className="loading-label">
        <span className="spinner" aria-hidden="true" />
        Đang tải thời tiết{cityName ? ` ${cityName}` : ''}…
      </p>
      <div className="panel skeleton-panel" aria-hidden="true">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--hero" />
        <div className="skeleton skeleton--row" />
        <div className="skeleton skeleton--row" />
        <div className="skeleton skeleton--row" />
        <div className="skeleton skeleton--row" />
      </div>
    </div>
  );
}
