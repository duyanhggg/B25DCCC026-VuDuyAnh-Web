export function EmptyState() {
  return (
    <section className="panel state" aria-live="polite">
      <svg
        className="state__art"
        viewBox="0 0 160 120"
        role="img"
        aria-label="Minh hoạ trời có mây"
      >
        <circle cx="108" cy="42" r="19" fill="#fbbf24" />
        <circle cx="108" cy="42" r="27" fill="#fbbf24" opacity="0.18" />
        <g fill="#c7d8ea">
          <circle cx="58" cy="76" r="17" />
          <circle cx="78" cy="68" r="22" />
          <circle cx="97" cy="78" r="14" />
          <rect x="42" y="78" width="68" height="18" rx="9" />
        </g>
        <g fill="#ffffff" opacity="0.85">
          <circle cx="70" cy="88" r="4" />
          <circle cx="84" cy="92" r="3" />
          <circle cx="94" cy="87" r="3.4" />
        </g>
      </svg>

      <h2>Chọn một thành phố để bắt đầu</h2>
      <p>
        Bấm vào tên thành phố trong danh sách để xem thời tiết hiện tại và dự báo 7 ngày. Dữ liệu
        được lấy trực tiếp từ Open-Meteo.
      </p>
    </section>
  );
}
