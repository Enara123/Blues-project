
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu");
    const navigation = document.querySelector("#primary-navigation");

    // Mobile navigation toggle
    if (menuButton && navigation) {
        menuButton.addEventListener("click", function () {
            const isExpanded =
                menuButton.getAttribute("aria-expanded") === "true";

            menuButton.setAttribute("aria-expanded", !isExpanded);
            navigation.classList.toggle("active");
        });
    }

    // Highlight the current page
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navigationLinks = document.querySelectorAll("header nav a");
    const brandingLink = document.querySelector("#branding a");

    navigationLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("current");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("current");
            link.removeAttribute("aria-current");
        }
    });

    // Highlight the branding link on the homepage
    if (brandingLink) {
        if (currentPage === "index.html") {
            brandingLink.classList.add("current");
            brandingLink.setAttribute("aria-current", "page");
        } else {
            brandingLink.classList.remove("current");
            brandingLink.removeAttribute("aria-current");
        }
    }
});
