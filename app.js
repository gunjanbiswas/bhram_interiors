const menu = document.getElementById("mobile-menu");
const navbarmenu = document.querySelector(".navbar__menu");

if ( menu && navbarmenu) {
    menu.addEventListener("click", function () {
        navbarmenu.classList.toggle("active");
        menu.classList.toggle("is-active");
    });
}

document.querySelectorAll(".navbar__links").forEach(link => {
    link.addEventListener("click", function () {
        if (navbarmenu) {
            navbarmenu.classList.remove("active");
        }
        if (menu) {
            menu.classList.remove("is-active");
        }
    });
});

const backtoTop = document.getElementById("back-to-top");

if (backtoTop) {
    backtoTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const revealItems = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });
}