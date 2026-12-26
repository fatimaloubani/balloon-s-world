

let currentLanguage = "en";

const languageButton = document.getElementById("languageBtn");

languageButton.addEventListener("click", function () {

    currentLanguage = currentLanguage === "en" ? "ar" : "en";

    document.documentElement.lang = currentLanguage;

    document.documentElement.dir =
        currentLanguage === "ar" ? "rtl" : "ltr";

    const translatedElements =
        document.querySelectorAll("[data-en][data-ar]");

    translatedElements.forEach(function (element) {

        element.textContent =
            element.getAttribute("data-" + currentLanguage);

    });

    languageButton.textContent =
        currentLanguage === "en" ? "EN | AR" : "AR | EN";

});



const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});



document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", function () {

    if (music.paused) {

        music.play()
            .then(function () {
                musicToggle.innerHTML =
                    '<i class="fas fa-pause"></i> Pause Music';
            })
            .catch(function () {
                musicToggle.innerHTML =
                    '<i class="fas fa-music"></i> Try Again';
            });

    } else {

        music.pause();

        musicToggle.innerHTML =
            '<i class="fas fa-music"></i> Play Music';

    }

});


document.getElementById("year").textContent =
    new Date().getFullYear();



const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});



console.log("Welcome to Balloon's World!");
console.log("Making every celebration magical!");