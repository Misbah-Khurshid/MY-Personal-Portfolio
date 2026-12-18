// ==============================
// 1. MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");

        const icon = menuToggle.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});


// ==============================
// 2. TYPING ANIMATION
// ==============================

const typingText = document.getElementById("typing-text");

const words = [
    "Software Engineering Student",
    "Web Developer",
    "Creative Thinker",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;
    } else {
        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;
    }

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentWord.length) {
        speed = 1500;
        deleting = true;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ==============================
// 3. SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .certificate-card, .education-card, .contact-content"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ==============================
// 4. ACTIVE NAVIGATION LINK
// ==============================

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ==============================
// 5. FOOTER YEAR
// ==============================

const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} All Rights Reserved.`;
}


// ==============================
// 6. PROFILE IMAGE FALLBACK
// ==============================

const profileImage = document.querySelector(".profile-image");

profileImage.addEventListener("error", () => {
    profileImage.style.display = "none";

    const frame = document.querySelector(".profile-frame");

    frame.style.background =
        "linear-gradient(145deg, #a78bfa, #60a5fa)";

    frame.style.display = "grid";
    frame.style.placeItems = "center";

    const fallback = document.createElement("span");

    fallback.textContent = "MK";
    fallback.style.fontSize = "75px";
    fallback.style.fontWeight = "700";
    fallback.style.color = "#0b1120";

    frame.appendChild(fallback);
});


// ==============================
// 7. CONSOLE MESSAGE
// ==============================

console.log("Welcome to Misbah's Portfolio!");
console.log("Portfolio loaded successfully.");