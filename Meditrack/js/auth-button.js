document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");

    const loginBtn = document.getElementById("loginBtn-header");
    const registerBtn = document.getElementById("registerBtn-header");
    const logoutBtn = document.getElementById("logoutBtn");

    if (token) {
        if (loginBtn) loginBtn.style.display = "none";
        if (registerBtn) registerBtn.style.display = "none";
        if (logoutBtn) logoutBtn.style.display = "inline-block";
    } else {
        if (loginBtn) loginBtn.style.display = "inline-block";
        if (registerBtn) registerBtn.style.display = "inline-block";
        if (logoutBtn) logoutBtn.style.display = "none";
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("token");
            window.location.href = "login.html";
        });
    }
});
