/**
 * ==============================================================================
 * BÀI TẬP THỰC HÀNH 1: TRANG GIỚI THIỆU TƯƠNG TÁC
 * Sinh viên thực hiện: Vũ Duy Anh
 * Mã số sinh viên:     B25DCCC026
 * Học viện:            Công nghệ Bưu chính Viễn thông (PTIT)
 * File:                script.js (Tách riêng biệt theo yêu cầu)
 * ==============================================================================
 */

// Đảm bảo toàn bộ mã JS chạy an toàn sau khi DOM được tải xong
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================================================
    // PHẦN 1: HIỂN THỊ LỜI CHÀO THEO BUỔI (SÁNG / CHIỀU / TỐI) DÙNG ĐỐI TƯỢNG DATE
    // Yêu cầu: Dùng document.getElementById() và .innerText
    // ==========================================================================
    function setupGreetingByTime() {
        // Khởi tạo đối tượng thời gian Date
        const currentDate = new Date();
        const currentHour = currentDate.getHours();
        const currentMinute = String(currentDate.getMinutes()).padStart(2, "0");

        // Lấy các phần tử hiển thị bằng document.getElementById()
        const greetingTextEl = document.getElementById("greetingText");
        const greetingQuoteEl = document.getElementById("greetingQuote");
        const currentTimeEl = document.getElementById("currentTime");

        let greeting = "";
        let quote = "";
        let periodName = "";

        // Phân loại lời chào theo khung giờ trong ngày
        if (currentHour >= 5 && currentHour < 12) {
            // Buổi sáng: 05:00 - 11:59
            greeting = "Chào buổi sáng! Chúc bạn ngày mới ngập tràn năng lượng 🌅";
            quote = "Mỗi buổi sáng là một cơ hội mới để học hỏi và bứt phá!";
            periodName = "Buổi sáng";
        } else if (currentHour >= 12 && currentHour < 18) {
            // Buổi chiều: 12:00 - 17:59
            greeting = "Chào buổi chiều! Chúc bạn làm việc và học tập hiệu quả 🌤️";
            quote = "Kiên trì với mục tiêu hôm nay để gặt hái kết quả ngày mai.";
            periodName = "Buổi chiều";
        } else {
            // Buổi tối / đêm: 18:00 - 04:59
            greeting = "Chào buổi tối! Chúc bạn có thời gian nghỉ ngơi thư giãn 🌙";
            quote = "Nghỉ ngơi thật tốt sau một ngày dài để nạp lại năng lượng.";
            periodName = "Buổi tối";
        }

        // Thao tác cập nhật văn bản lên giao diện bằng .innerText
        if (greetingTextEl) {
            greetingTextEl.innerText = greeting;
        }
        if (greetingQuoteEl) {
            greetingQuoteEl.innerText = quote;
        }
        if (currentTimeEl) {
            currentTimeEl.innerText = `Bây giờ là ${currentHour}:${currentMinute} (${periodName})`;
        }
    }

    // Gọi hàm cập nhật lời chào ngay khi trang tải
    setupGreetingByTime();


    // ==========================================================================
    // PHẦN 2: NÚT BẤM "ĐỔI MÀU NỀN" (DARK / LIGHT MODE TOGGLE)
    // Yêu cầu:
    // - Dùng addEventListener để bắt sự kiện click
    // - Dùng document.getElementById()
    // - Dùng .innerText và .style để thay đổi giao diện DOM
    // ==========================================================================
    const btnToggleBg = document.getElementById("btnToggleBg");
    const myBody = document.getElementById("mainBody");
    const themeIconEl = document.getElementById("themeIcon");
    const themeLabelEl = document.getElementById("themeLabel");
    const welcomePanel = document.getElementById("welcomePanel");
    const infoCards = document.getElementsByClassName("card-box");

    // Biến cờ (flag) theo dõi trạng thái màu nền hiện tại
    let isDarkTheme = false;

    if (btnToggleBg) {
        // Gắn sự kiện click bằng addEventListener
        btnToggleBg.addEventListener("click", function () {
            // Đảo trạng thái cờ
            isDarkTheme = !isDarkTheme;

            if (isDarkTheme) {
                // ================= CHUYỂN SANG NỀN TỐI (DARK MODE) =================
                // 1. Thao tác thuộc tính .style trên body
                myBody.style.backgroundColor = "#0b0f19";
                myBody.style.color = "#e2e8f0";

                // 2. Thao tác .style trên khối chào mừng
                if (welcomePanel) {
                    welcomePanel.style.backgroundColor = "#111827";
                    welcomePanel.style.borderColor = "#1f2937";
                }

                // 3. Thao tác .style trên từng card thông tin
                for (let i = 0; i < infoCards.length; i++) {
                    infoCards[i].style.backgroundColor = "#111827";
                    infoCards[i].style.borderColor = "#1f2937";
                }

                // 4. Thao tác .innerText để đổi nhãn nút
                themeLabelEl.innerText = "Chế độ Sáng";
                themeIconEl.innerText = "☀️";

                // 5. Cập nhật CSS variables hỗ trợ
                document.documentElement.style.setProperty("--text-primary", "#f8fafc");
                document.documentElement.style.setProperty("--text-muted", "#94a3b8");
                document.documentElement.style.setProperty("--badge-bg", "#1e293b");
                document.documentElement.style.setProperty("--accent-light", "rgba(225, 29, 72, 0.2)");
            } else {
                // ================= TRỞ VỀ NỀN SÁNG (LIGHT MODE) =================
                // 1. Thao tác thuộc tính .style trên body
                myBody.style.backgroundColor = "#f8fafc";
                myBody.style.color = "#0f172a";

                // 2. Thao tác .style trên khối chào mừng
                if (welcomePanel) {
                    welcomePanel.style.backgroundColor = "#ffffff";
                    welcomePanel.style.borderColor = "#e2e8f0";
                }

                // 3. Thao tác .style trên từng card thông tin
                for (let i = 0; i < infoCards.length; i++) {
                    infoCards[i].style.backgroundColor = "#ffffff";
                    infoCards[i].style.borderColor = "#e2e8f0";
                }

                // 4. Thao tác .innerText để đổi nhãn nút
                themeLabelEl.innerText = "Đổi màu nền";
                themeIconEl.innerText = "🌙";

                // 5. Khôi phục CSS variables
                document.documentElement.style.setProperty("--text-primary", "#0f172a");
                document.documentElement.style.setProperty("--text-muted", "#64748b");
                document.documentElement.style.setProperty("--badge-bg", "#f1f5f9");
                document.documentElement.style.setProperty("--accent-light", "#ffe4e6");
            }
        });
    }
});
