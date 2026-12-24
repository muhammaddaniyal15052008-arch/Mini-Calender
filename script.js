const date = document.getElementById('date');
const day = document.getElementById('day');
const month = document.getElementById('month');
const year = document.getElementById('year');

const weekDays = ['Sunday','Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthsName = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function updateCalendar() {
  const today = new Date();
  date.textContent = String(today.getDate()).padStart(2, '0');
  day.textContent = weekDays[today.getDay()];
  month.textContent = monthsName[today.getMonth()];
  year.textContent = today.getFullYear();
}
updateCalendar();
setInterval(updateCalendar, 1000);
