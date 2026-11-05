# Thời tiết Việt Nam — React + Open-Meteo

Ứng dụng xem thời tiết 8 thành phố Việt Nam, dữ liệu lấy trực tiếp từ
[Open-Meteo](https://open-meteo.com/en/docs) (miễn phí, không cần API key).

## Chạy ứng dụng

```bash
cd B25DCCC026_VuDuyAnh_WeatherApp
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # kiểm tra TypeScript + build production vào dist/
npm run preview  # xem bản build
```

## Chức năng

| Yêu cầu | Cách đáp ứng |
| --- | --- |
| YC1 — Danh sách 8 thành phố, thành phố đang chọn nổi bật | `src/data/cities.ts`, `src/components/CityList.tsx` (nền + viền xanh, chấm tròn đậm, `aria-pressed`) |
| YC2 — Thời tiết hiện tại | `src/components/CurrentWeatherPanel.tsx`: biểu tượng SVG, mô tả tiếng Việt, nhiệt độ, độ ẩm, tốc độ gió, thời điểm cập nhật |
| YC3 — Dự báo 7 ngày | `src/components/ForecastPanel.tsx`: thứ, ngày, biểu tượng, nhiệt độ cao nhất / thấp nhất (kèm thanh so sánh nền nhiệt trong tuần) |
| YC4 — Trạng thái chưa chọn / đang tải / lỗi | `EmptyState`, `LoadingState` (skeleton + spinner), `ErrorState` có nút **Thử lại** |
| YC5 — Đổi °C / °F không gọi lại API | Nhiệt độ luôn lưu ở °C trong `useWeather`; `formatTemp` chỉ quy đổi khi hiển thị, đổi đơn vị không tạo request mới |
| YC6 — Responsive | `.layout` 1 cột mặc định, từ `768px` thành 2 cột (danh sách bên trái, nội dung bên phải) |

### Nâng cao đã làm

- **Tìm kiếm không phân biệt dấu** — `src/lib/text.ts` chuẩn hoá NFD và `đ → d`, tìm theo tên,
  vùng và tên gọi khác (`sai gon`, `tphcm`, `da lat`…).
- **Thành phố yêu thích** — nút ★ lưu trong `localStorage` (`weather-vn:favorites`), thành phố yêu
  thích luôn được xếp lên đầu danh sách.
- **Đổi màu nền theo thời tiết** — `themeForCode` trả về nhóm thời tiết, `App` gắn class
  `theme-clear / partly / cloudy / fog / drizzle / rain / snow / thunder` để đổi gradient nền.
- **TypeScript** — toàn bộ dự án dùng TS strict, có kiểu cho dữ liệu API.
- Đơn vị °C/°F được ghi nhớ trong `localStorage`; dữ liệu mỗi thành phố được cache trong bộ nhớ nên
  chuyển qua lại giữa các thành phố không gọi lại API; nút **Thử lại** bỏ qua cache để tải mới.

## Cấu trúc

```
src/
├─ App.tsx                 # bố cục, trạng thái chọn thành phố, tìm kiếm, yêu thích, đơn vị
├─ main.tsx
├─ styles.css              # giao diện responsive + nền theo thời tiết
├─ data/cities.ts          # 8 thành phố: toạ độ, vùng, alias tìm kiếm
├─ hooks/useWeather.ts     # gọi API, cache theo thành phố, trạng thái loading/error, retry
├─ lib/
│  ├─ api.ts               # Open-Meteo: dựng URL, kiểm tra dữ liệu, thông báo lỗi
│  ├─ weather.ts           # mã WMO → mô tả tiếng Việt + nhóm thời tiết
│  ├─ format.ts            # °C/°F, thứ/ngày, thời điểm cập nhật
│  ├─ text.ts              # bỏ dấu tiếng Việt
│  └─ storage.ts           # đọc/ghi localStorage an toàn
└─ components/             # CityList, CurrentWeatherPanel, ForecastPanel, SearchBar,
                           # UnitToggle, Empty/Loading/Error state, icons
```

## API

`GET https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FHo_Chi_Minh&forecast_days=7`

Dùng `current.temperature_2m` (°C), `current.relative_humidity_2m` (%), `current.wind_speed_10m`
(km/h), `current.weather_code`, `current.time`; dự báo lấy 4 mảng `daily.*` dài 7 phần tử, phần tử
thứ `i` thuộc cùng một ngày.
