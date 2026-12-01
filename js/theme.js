// ========================================
// DARK MODE
// ========================================

const themeToggle =
    document.getElementById("theme-toggle");

const themeIcon =
    themeToggle.querySelector("i");


// ========================================
// LOAD SAVED THEME
// ========================================

const savedTheme =
    localStorage.getItem("solarWiseTheme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeIcon.classList.remove("ph-moon");

    themeIcon.classList.add("ph-sun");

}


// ========================================
// TOGGLE THEME
// ========================================

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");


    const isDarkMode =
        document.body.classList.contains("dark-mode");


    if (isDarkMode) {

        localStorage.setItem(
            "solarWiseTheme",
            "dark"
        );

        themeIcon.classList.remove("ph-moon");

        themeIcon.classList.add("ph-sun");

    } else {

        localStorage.setItem(
            "solarWiseTheme",
            "light"
        );

        themeIcon.classList.remove("ph-sun");

        themeIcon.classList.add("ph-moon");

    }

});