/**
 * Muroona Spine & Joint Clinic
 * Website JavaScript
 */

(function () {
    "use strict";

    // ========================================
    // LANGUAGE TOGGLE
    // ========================================
    const langToggle = document.getElementById("langToggle");
    const htmlEl = document.documentElement;
    let currentLang = localStorage.getItem("muroona-lang") || "en";

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("muroona-lang", lang);

        if (lang === "ar") {
            htmlEl.setAttribute("dir", "rtl");
            htmlEl.setAttribute("lang", "ar");
        } else {
            htmlEl.setAttribute("dir", "ltr");
            htmlEl.setAttribute("lang", "en");
        }

        // Update all translatable elements
        document.querySelectorAll("[data-en][data-ar]").forEach(function (el) {
            var text = el.getAttribute("data-" + lang);
            if (text) {
                el.textContent = text;
            }
        });

        // Handle hero title — always show both languages
        var heroEn = document.querySelector(".hero-title-en");
        var heroAr = document.querySelector(".hero-title-ar");
        if (heroEn && heroAr) {
            heroEn.style.display = "block";
            heroAr.style.display = "block";
        }

        // Update lang toggle button text
        var langEn = langToggle.querySelector(".lang-en");
        var langAr = langToggle.querySelector(".lang-ar");
        if (lang === "en") {
            langEn.style.display = "";
            langAr.style.display = "none";
        } else {
            langEn.style.display = "none";
            langAr.style.display = "";
        }
    }

    langToggle.addEventListener("click", function () {
        setLanguage(currentLang === "en" ? "ar" : "en");
    });

    // Apply saved language on load
    setLanguage(currentLang);

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    var navbar = document.getElementById("nav");

    function handleScroll() {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // ========================================
    // MOBILE HAMBURGER MENU
    // ========================================
    var hamburger = document.getElementById("hamburger");
    var navLinks = document.getElementById("navLinks");

    hamburger.addEventListener("click", function () {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            hamburger.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // ========================================
    // ACTIVE NAV LINK ON SCROLL
    // ========================================
    var sections = document.querySelectorAll("section[id]");
    var navAnchors = document.querySelectorAll(".nav-links a");

    function updateActiveLink() {
        var scrollPos = window.scrollY + 120;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute("id");

            if (scrollPos >= top && scrollPos < top + height) {
                navAnchors.forEach(function (a) {
                    a.classList.remove("active");
                    if (a.getAttribute("href") === "#" + id) {
                        a.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            var targetId = this.getAttribute("href");
            if (targetId === "#") return;

            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // ========================================
    // CALL BUTTONS — ensure tel: works
    // ========================================
    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.addEventListener("click", function (e) {
            var phone = this.getAttribute("href").replace("tel:", "");
            // On desktop, try to open via window.location
            // On mobile, the default tel: behavior handles it
            if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
                // Mobile: let default behavior handle it
                return;
            }
            // Desktop: try to open tel link
            e.preventDefault();
            window.location.href = "tel:" + phone;
        });
    });
})();