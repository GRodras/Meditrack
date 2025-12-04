document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. LÓGICA DE LOGIN
    // ==========================================
    const loginForm = document.getElementById("loginForm");
    
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            // Usamos .trim() para evitar errores por espacios accidentales
            const emailInput = document.getElementById("loginEmail").value.trim();
            const passwordInput = document.getElementById("loginPassword").value.trim();

            try {
                // Asegúrate que el puerto 5238 es el correcto (mira la consola negra del backend)
                const res = await fetch("http://localhost:5238/api/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ 
                        email: emailInput, 
                        password: passwordInput 
                    })
                });

                if (!res.ok) {
                    const errorText = await res.text();
                    // Muestra el error exacto que envía el backend (ej: "Usuario no existe")
                    alert("Error Login: " + errorText); 
                    return;
                }

                const data = await res.json();
                
                // Guardamos el token
                localStorage.setItem("token", data.token);
                
                // Redirigimos a la página principal
                window.location.href = "home.html";

            } catch (error) {
                console.error("Error Login:", error);
                alert("No se pudo conectar con el servidor (Revisa que el Backend esté encendido).");
            }
        });
    }

    // ==========================================
    // 2. LÓGICA DE REGISTRO
    // ==========================================
    const registerForm = document.getElementById("registerForm");
    
    if (registerForm) {
        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const nameInput = document.getElementById("registerName").value.trim();
            const emailInput = document.getElementById("registerEmail").value.trim();
            const passwordInput = document.getElementById("registerPassword").value.trim();

            try {
                const res = await fetch("http://localhost:5238/api/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: nameInput,
                        email: emailInput,
                        password: passwordInput
                    })
                });

                if (!res.ok) {
                    const errorText = await res.text();
                    alert("Error Registro: " + errorText);
                    return;
                }

                // Si todo va bien
                alert("¡Cuenta creada con éxito! Ahora inicia sesión.");
                window.location.href = "login.html";

            } catch (error) {
                console.error("Error Registro:", error);
                alert("Error de conexión al registrarse.");
            }
        });
    }
});