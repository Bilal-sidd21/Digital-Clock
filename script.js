let clock = document.getElementById("clock");
let date = document.getElementById("date");

function updateClock() {

    let now = new Date();

    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    let day = String(now.getDate()).padStart(2, "0");
    let month = String(now.getMonth() + 1).padStart(2, "0");
    let year = now.getFullYear();

    clock.textContent = `${hours}:${minutes}:${seconds}`;

    date.textContent = `${day}/${month}/${year}`;
}

updateClock();

setInterval(updateClock, 1000);