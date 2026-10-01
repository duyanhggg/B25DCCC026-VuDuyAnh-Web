document.addEventListener("DOMContentLoaded", () => {
    const body = document.getElementById("mainBody");
    const menuToggle = document.getElementById("menuToggle");
    const siteNav = document.getElementById("siteNav");
    const themeToggle = document.getElementById("themeToggle");
    const currentYear = document.getElementById("currentYear");
    const currentTime = document.getElementById("currentTime");

    currentYear.textContent = new Date().getFullYear();

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    currentTime.textContent = `Bây giờ là ${hours}:${minutes}`;

    menuToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => siteNav.classList.remove("open"));
    });

    themeToggle.addEventListener("click", () => {
        const isDark = body.dataset.theme === "dark";
        body.dataset.theme = isDark ? "light" : "dark";
        themeToggle.innerHTML = isDark ? "☾ <span>Dark mode</span>" : "☀ <span>Light mode</span>";
    });

    const filters = document.querySelectorAll(".filter");
    const cards = document.querySelectorAll(".project-card");
    const search = document.getElementById("projectSearch");
    const emptyState = document.getElementById("emptyState");
    let selectedFilter = "all";

    const updateProjects = () => {
        const term = search.value.toLowerCase().trim();
        let visible = 0;

        cards.forEach((card) => {
            const matchesFilter = selectedFilter === "all" || card.dataset.tags.includes(selectedFilter);
            const matchesSearch = card.textContent.toLowerCase().includes(term);
            const isVisible = matchesFilter && matchesSearch;

            card.hidden = !isVisible;
            if (isVisible) visible += 1;
        });

        emptyState.hidden = visible > 0;
    };

    filters.forEach((filter) => {
        filter.addEventListener("click", () => {
            filters.forEach((item) => item.classList.remove("active"));
            filter.classList.add("active");
            selectedFilter = filter.dataset.filter;
            updateProjects();
        });
    });

    search.addEventListener("input", updateProjects);

    const message = document.getElementById("message");
    const charCount = document.getElementById("charCount");
    message.addEventListener("input", () => {
        charCount.textContent = `${message.value.length} / 500`;
    });

    document.getElementById("contactForm").addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const errors = {
            name: name.value.trim().length < 2 ? "Vui lòng nhập ít nhất 2 ký tự." : "",
            email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "Email chưa đúng định dạng." : "",
            message: message.value.trim().length < 10 ? "Lời nhắn cần ít nhất 10 ký tự." : ""
        };

        Object.entries(errors).forEach(([key, value]) => {
            document.getElementById(`${key}Error`).textContent = value;
        });

        const valid = Object.values(errors).every((error) => !error);
        const status = document.getElementById("formStatus");
        status.textContent = valid ? "Cảm ơn bạn! Mình sẽ phản hồi sớm." : "Kiểm tra lại các trường được đánh dấu.";
        status.className = valid ? "form-status success" : "form-status";
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("visible");
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach((section) => revealObserver.observe(section));
});
