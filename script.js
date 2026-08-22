function updateClock() {
  let now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm;

  if (hours >= 12) {
    ampm = "PM";
  } else {
    ampm = "AM";
  }

  if (hours > 12) {
    hours = hours - 12;
  }

  if (hours == 0) {
    hours = 12;
  }

  if (hours < 10) {
    hours = "0" + hours;
  }

  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  document.getElementById("clock").innerHTML =
    hours + ":" + minutes + ":" + seconds + " " + ampm;

  let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();

  if (day < 10) {
    day = "0" + day;
  }

  if (month < 10) {
    month = "0" + month;
  }

  document.getElementById("date").innerHTML = day + "/" + month + "/" + year;
}

setInterval(updateClock, 1000);
updateClock();
