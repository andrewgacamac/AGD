declare const lucide: any;

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Scroll animations with Intersection Observer
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Add staggered delay based on element index if multiple elements enter at once
                    const target = entry.target as HTMLElement;
                    target.style.transitionDelay = `${i * 0.1}s`;
                    target.classList.add("visible");
                    observer.unobserve(target); // Only animate once
                }
            });
        },
        { threshold: 0.15 }
    );

    // Apply to all elements with .animate-on-scroll unless prefers-reduced-motion is active
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.querySelectorAll(".animate-on-scroll").forEach((el) => {
            el.classList.add("hidden");
            observer.observe(el);
        });
    }

    // Nav shrink on scroll
    window.addEventListener("scroll", () => {
        const nav = document.getElementById("navbar");
        if (nav) {
            nav.classList.toggle("scrolled", window.scrollY > 50);
        }
    });

    // Mobile Menu Toggle
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-menu");
    const close = document.getElementById("mobile-close");

    if (toggle && menu && close) {
        toggle.addEventListener("click", () => {
            const isOpen = menu.classList.toggle("open");
            toggle.classList.toggle("open", isOpen);
            toggle.setAttribute("aria-expanded", String(isOpen));
            menu.setAttribute("aria-hidden", String(!isOpen));
            document.body.style.overflow = isOpen ? "hidden" : ""; // prevent bg scroll
        });

        close.addEventListener("click", () => {
            menu.classList.remove("open");
            toggle.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
            menu.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        });

        // Close on any link click inside mobile menu
        menu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => close.click());
        });
    }

    // Active state highlighting for navigation links
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute("id") || "";
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href")?.includes(current)) {
                link.classList.add("active");
            }
        });
    });
});
