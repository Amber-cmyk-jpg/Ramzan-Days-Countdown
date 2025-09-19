
function parseDateInput(d) {
  if (!d) return null;
  var parts = d.split('-');
  if (parts.length !== 3) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function toUTCDateOnlyMs(date) {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

var MS_PER_DAY = 24 * 60 * 60 * 1000;

function daysUntil(targetDate, fromDate) {
  var from = toUTCDateOnlyMs(fromDate || new Date());
  var to = toUTCDateOnlyMs(targetDate);
  return Math.ceil((to - from) / MS_PER_DAY);
}

function daysSince(startDate, fromDate) {
  var from = toUTCDateOnlyMs(fromDate || new Date());
  var start = toUTCDateOnlyMs(startDate);
  return Math.floor((from - start) / MS_PER_DAY);
}

var countdown = document.getElementById('countdown');
var dayinfo = document.getElementById('dayinfo');
var input = document.getElementById('ramadanStart');

function update() {
  if (!input) return;
  var startDate = parseDateInput(input.value);
  if (!startDate) {
    countdown.textContent = 'Please enter a valid start date.';
    dayinfo.textContent = '';
    return;
  }

  var today = new Date();
  var diff = daysUntil(startDate, today); 

  if (diff > 0) {
    countdown.textContent = `${diff} day${diff === 1 ? '' : 's'} are remaining.`;
  } else if (diff === 0) {
    countdown.textContent = 'Today is the start date!';
    dayinfo.textContent = 'Today is day 1 of Ramadan.';
  } else {
    var daysPassed = daysSince(startDate, today); 
    var dayNum = daysPassed + 1;
    countdown.textContent = `Ramadan started ${Math.abs(diff)} day${Math.abs(diff) === 1 ? '' : 's'} ago.`;
    dayinfo.textContent = `Today is day ${dayNum} of Ramadan.`;
  }
}

if (input) {
  input.addEventListener('change', update);
}
window.addEventListener('load', update);
