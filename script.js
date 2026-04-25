// ========== Toggle Mobile Menu ==========
const navLinks = document.querySelector(".nav-links");

const menuBtn = document.createElement("div");
menuBtn.innerHTML = "☰";
menuBtn.classList.add("menu-btn");
document.querySelector("nav").appendChild(menuBtn);

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// ========== Smooth Scroll ==========
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });

        navLinks.classList.remove("show");
    });
});


// ========== Scroll Animation ==========
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;

        if (sectionTop < triggerPoint) {
            section.classList.add("active");
        }
    });
});
