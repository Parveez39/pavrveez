// Mobile menu
function toggleMenu() {
    const menu = document.getElementById("navMenu");

    if (menu) {
        menu.classList.toggle("active");
    }
}


// Dark / Light mode
function toggleTheme() {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem("gamezoneTheme", isLight ? "light" : "dark");
}


// Load saved theme
window.addEventListener("DOMContentLoaded", () => {

    const savedTheme = localStorage.getItem("gamezoneTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light");
    }

});


// Search games
function searchGames() {

    const input = document
        .getElementById("gameSearch")
        .value
        .toLowerCase();

    const games = document.querySelectorAll(".game-item");

    games.forEach(game => {

        const name = game
            .querySelector("h3")
            .textContent
            .toLowerCase();

        if (name.includes(input)) {
            game.style.display = "";
        } else {
            game.style.display = "none";
        }

    });

}


// Filter games
function filterGames(category) {

    const games = document.querySelectorAll(".game-item");

    games.forEach(game => {

        if (
            category === "all" ||
            game.dataset.category === category
        ) {
            game.style.display = "";
        } else {
            game.style.display = "none";
        }

    });

}