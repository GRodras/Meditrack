document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5238/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    });

    if (!res.ok) return alert("Invalid credentials");

    const data = await res.json();
    localStorage.setItem("token", data.token);

    const redirect = localStorage.getItem("redirectAfterLogin");
    window.location.href = redirect || "home.html";
  });
});
