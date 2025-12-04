const API_URL = "http://localhost:5238/api/reminder";

// ===============================
//      DATE FORMATTER
// ===============================
function formatDateToDisplay(dateStr) {
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = String(d.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
}

// ===============================
//      NOTIFICATION SYSTEM
// ===============================

async function requestNotificationPermission() {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
        await Notification.requestPermission();
    }
}

function sendInstantNotification(reminder) {
    if (!("Notification" in window)) return;

    if (Notification.permission === "granted") {
        new Notification("New Reminder Added", {
            body: `${reminder.title}\n${formatDateToDisplay(reminder.date)} - ${reminder.time}`,
            icon: "img/bell.png"
        });
    }
}

function scheduleNotifications(reminders) {
    reminders.forEach(r => {
        if (!r.date || !r.time) return;

        const fullDate = new Date(`${r.date}T${r.time}`);
        const now = Date.now();
        const diff = fullDate.getTime() - now;

        if (diff > 0) {
            console.log(`Notificación programada para ${diff / 1000}s`);

            setTimeout(() => {
                new Notification("Reminder", {
                    body: `${r.title}\n${r.notes || ""}`,
                    icon: "img/bell.png"
                });
            }, diff);
        }
    });
}

// ===============================
//  MAIN SCRIPT
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    requestNotificationPermission();
    cargarDatos();

    const modal = document.getElementById("miModal");
    document.getElementById("openModalBtn").addEventListener("click", () => {
        modal.style.display = "flex";
    });

    document.getElementById("closeModalBtn").addEventListener("click", () => {
        modal.style.display = "none";
    });

    document.getElementById("formGuardar").addEventListener("submit", async (e) => {
        e.preventDefault();

        const datos = {
            title: document.getElementById("titulo").value,
            date: document.getElementById("fecha").value,
            time: document.getElementById("hora").value,
            notes: document.getElementById("notas").value
        };

        const token = localStorage.getItem("token");

        try {
            const respuesta = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify(datos)
            });

            if (respuesta.ok) {
                const savedReminder = await respuesta.json();

                sendInstantNotification(savedReminder);

                modal.style.display = "none";
                document.getElementById("formGuardar").reset();
                cargarDatos();
            } else {
                alert("Error while saving: " + await respuesta.text());
            }

        } catch (error) {
            console.error(error);
            alert("Error of conexion");
        }
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("token");
        window.location.href = "login.html";
    });
});

// ===============================
//  CARGAR LISTA DE RECORDATORIOS
// ===============================

async function cargarDatos() {
    const token = localStorage.getItem("token");
    const divLista = document.getElementById("listaRecordatorios");

    try {
        const respuesta = await fetch(API_URL, {
            headers: { "Authorization": "Bearer " + token }
        });

        if (respuesta.status === 401) {
            alert("Tu sesión caducó.");
            localStorage.removeItem("token");
            window.location.href = "login.html";
            return;
        }

        const lista = await respuesta.json();
        divLista.innerHTML = "";

        if (lista.length === 0) {
            divLista.innerHTML = "<p>You dont't have any reminders.</p>";
            return;
        }

        lista.forEach(item => {
            const elemento = document.createElement("div");
            elemento.className = "reminder-item";
            elemento.innerHTML = `
                <div>
                    <strong>${item.title}</strong><br>
                    <small>${formatDateToDisplay(item.date)} a las ${item.time}</small><br>
                    ${item.notes ? `<em>${item.notes}</em>` : ""}
                </div>
                <button onclick="borrar(${item.id})" style="background:red; color:white; padding:5px;">X</button>
            `;
            divLista.appendChild(elemento);
        });

        scheduleNotifications(lista);

    } catch (error) {
        console.error(error);
        divLista.innerHTML = "<p style='color:red'>Error loading data.</p>";
    }
}

// ===============================
//       FUNCIÓN DE BORRAR
// ===============================

async function borrar(id) {
    if (!confirm("¿Borrar?")) return;

    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + token }
    });

    cargarDatos();
}
