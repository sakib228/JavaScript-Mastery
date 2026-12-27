// Elements from the page
const hoursText = document.getElementById("hours");
const minutesText = document.getElementById("minutes");
const secondsText = document.getElementById("seconds");
const ampmText = document.getElementById("ampm");
const weekdayText = document.getElementById("weekday");
const dateText = document.getElementById("date");
const progressBar = document.getElementById("progress-bar");

// getDay() and getMonth() return numbers, so we look up the names here
const weekdays = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Turns 5 into "05"
function addZero(number) {
  return String(number).padStart(2, "0");
}

function showTime(now) {
  let hours = now.getHours(); // 0 to 23
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert to 12-hour format (0 becomes 12)
  hours = hours % 12;
  if (hours === 0) {
    hours = 12;
  }

  hoursText.textContent = addZero(hours);
  minutesText.textContent = addZero(minutes);
  secondsText.textContent = addZero(seconds);
  ampmText.textContent = ampm;

  // The bar fills up once every minute
  progressBar.style.width = (seconds / 59) * 100 + "%";
}

function showDate(now) {
  const weekday = weekdays[now.getDay()];
  const month = months[now.getMonth()];
  const day = now.getDate();
  const year = now.getFullYear();

  weekdayText.textContent = weekday;
  dateText.textContent = day + " " + month + " " + year;
}

function updateClock() {
  const now = new Date(); // local time of the browser

  showTime(now);
  showDate(now);
}

updateClock();                  // show the time immediately
setInterval(updateClock, 1000); // then update every second
