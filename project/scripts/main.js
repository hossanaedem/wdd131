
// =====================================
// SELECT HTML ELEMENTS
// =====================================

const menuButton = document.querySelector("#menu-button");
const primaryNav = document.querySelector("#primary-nav");

const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");


// =====================================
// MOBILE NAVIGATION FUNCTION
// =====================================

function toggleMenu() {

    const isExpanded =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

    menuButton.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
    );

    primaryNav.classList.toggle("open");
}


// =====================================
// CLOSE MENU FUNCTION
// =====================================

function closeMenu() {

    primaryNav.classList.remove("open");

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.setAttribute(
        "aria-label",
        "Open navigation menu"
    );
}


// =====================================
// FOOTER DATE FUNCTION
// =====================================

function displayFooterDates() {

    const today = new Date();

    currentYear.textContent = today.getFullYear();

    const modifiedDate = new Date(document.lastModified);

    lastModified.textContent = modifiedDate.toLocaleDateString(
        "en-GB",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}


// =====================================
// EVENT LISTENERS
// =====================================

// Open and close the mobile navigation.

menuButton.addEventListener("click", toggleMenu);


// Close navigation after selecting a page.

const navigationLinks =
    primaryNav.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


// Close the menu when Escape is pressed.

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
    }

});


// =====================================
// INITIALIZE WEBSITE
// =====================================

displayFooterDates();
