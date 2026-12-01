// ========================================
// MOBILE MENU
// ========================================

const menuButton =
    document.querySelector(".menu-button");

const navLinks =
    document.querySelector(".nav-links");


// ========================================
// OPEN / CLOSE MENU
// ========================================

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("mobile-menu");

});


// ========================================
// CLOSE MENU WHEN LINK IS CLICKED
// ========================================

const navItems =
    document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("mobile-menu");

    });

});