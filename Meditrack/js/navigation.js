// navigation.js
document.addEventListener("DOMContentLoaded", () => {
    loadHeader();
    protectPage();
});

function loadHeader() {
    const header = document.getElementById("main-header");
    if (!header) return;

    const token = localStorage.getItem("token");
    const isLogged = !!token;


    if (isLogged) {
        document.getElementById("logoutBtn").addEventListener("click", logout);
    }
}

function protectPage() {
    const protectedPages = [
        "home.html",
        "reminders.html",
        "calendar.html",
        "profile.html"
    ];

    const current = location.pathname.split("/").pop();
    const token = localStorage.getItem("token");

    if (protectedPages.includes(current) && !token) {
        location.href = "login.html";
    }
}

function logout() {
    localStorage.removeItem("token");
    location.href = "index.html";
}
