const navLinks = [...document.querySelectorAll("nav a")];
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const observer = new IntersectionObserver((entries) => {
    const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) {
        return;
    }

    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
}, {
    rootMargin: "-20% 0px -65% 0px",
    threshold: [0.1, 0.25, 0.5]
});

sections.forEach((section) => observer.observe(section));

document.querySelectorAll("pre > button").forEach((button) => {
    button.addEventListener("click", async () => {
        const code = button.parentElement.querySelector("code").innerText;
        try {
            await navigator.clipboard.writeText(code);
            button.innerText = "완료";
        } catch (error) {
            button.innerText = "실패";
        }
        setTimeout(() => { button.innerText = "복사"; }, 1200);
    });
});
