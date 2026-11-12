const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-toggle-label");
const themeIcon = themeToggle.querySelector(".theme-toggle-icon");

themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
    themeIcon.textContent = isLight ? "☾" : "☼";
});

if (window.ScrollReveal && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveal = window.ScrollReveal({
        distance: "18px",
        duration: 650,
        easing: "ease-out",
        viewFactor: 0.15,
    });

    reveal.reveal("#hero h1, main section h2, .featured-project, .project-card, footer", {
        interval: 80,
    });
}
