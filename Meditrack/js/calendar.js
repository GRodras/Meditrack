// calendar.js
let currentDate = new Date();

document.addEventListener("DOMContentLoaded", () => {
    loadRemindersForCalendar();
    document.getElementById("prevMonth").onclick = () => changeMonth(-1);
    document.getElementById("nextMonth").onclick = () => changeMonth(1);
});

let calendarReminders = [];

async function loadRemindersForCalendar() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5238/api/reminder", {
        headers: { "Authorization": "Bearer " + token }
    });

    calendarReminders = await res.json();
    renderCalendar();
}

function renderCalendar() {
    const grid = document.getElementById("calendarGrid");
    grid.innerHTML = "";

    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    document.getElementById("currentMonth").textContent =
        currentDate.toLocaleString("en-US", { month: "long", year: "numeric" });

    const firstDay = new Date(year, month, 1).getDay();
    const lastDay = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        grid.innerHTML += `<div class="empty"></div>`;
    }

    for (let day = 1; day <= lastDay; day++) {
        const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const events = calendarReminders.filter(r => r.date === dateString);

        const html = `
            <div class="day">
                <span class="number">${day}</span>
                ${events.map(e => `<div class="event">${e.title}</div>`).join("")}
            </div>
        `;

        grid.innerHTML += html;
    }
}

function changeMonth(step) {
    currentDate.setMonth(currentDate.getMonth() + step);
    renderCalendar();
}
