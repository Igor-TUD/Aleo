// All bookings are fictional. Edits are kept in memory for the demo.
const schedule = document.querySelector('#bookings');
if (schedule) {
  const demoDate = Date.UTC(2026, 11, 8);
  const dayLength = 86400000;
  const bookings = [
    { day: -1, time: '14:00', client: 'Orla Walsh', service: 'Short cut', channel: 'SMS', status: 'Completed' },
    { day: 0, time: '09:00', client: 'Sean Byrne', service: 'Beard trim', channel: 'SMS', status: 'Completed' },
    { day: 0, time: '10:30', client: 'Jamie Murphy', service: 'Haircut & finish', channel: 'Phone', status: 'Confirmed' },
    { day: 0, time: '11:15', client: 'Alex Kelly', service: 'Skin fade', channel: 'RCS', status: 'Confirmed' },
    { day: 0, time: '13:00', client: 'Conor Ryan', service: 'Cut & beard trim', channel: 'Phone', status: 'Confirmed' },
    { day: 0, time: '15:30', client: 'Sam Doyle', service: 'Haircut & finish', channel: 'SMS', status: 'Confirmed' },
    { day: 1, time: '11:30', client: 'Rory Nolan', service: 'Skin fade', channel: 'RCS', status: 'Confirmed' }
  ];
  let day = 0;
  let selectedBooking;
  const detail = document.querySelector('#detail');
  const statusField = document.querySelector('#status');
  const formatDay = new Intl.DateTimeFormat('en-IE', { dateStyle: 'full', timeZone: 'UTC' });

  function renderSchedule() {
    const entries = bookings.filter(booking => booking.day === day);
    document.querySelector('#day-label').textContent = formatDay.format(demoDate + day * dayLength);
    document.querySelector('#total').textContent = entries.length;
    document.querySelector('#upcoming').textContent = entries.filter(booking => booking.status === 'Confirmed').length;
    document.querySelector('#completed').textContent = entries.filter(booking => booking.status === 'Completed').length;
    if (!entries.length) {
      schedule.innerHTML = '<p class="empty">No appointments scheduled for this day.</p>';
      return;
    }
    const rows = entries.map(booking => `<tr>
      <td>${booking.time}</td>
      <td><button class="row-button" data-booking="${bookings.indexOf(booking)}">${booking.client}</button></td>
      <td class="service-col">${booking.service}</td><td class="channel-col">${booking.channel}</td>
      <td><span class="badge ${booking.status.toLowerCase()}">${booking.status}</span></td></tr>`).join('');
    schedule.innerHTML = `<table aria-label="Appointments for the selected day"><thead><tr><th>Time</th><th>Customer</th>
      <th class="service-col">Service</th><th class="channel-col">Channel</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  schedule.addEventListener('click', event => {
    const trigger = event.target.closest('[data-booking]');
    if (!trigger) return;
    selectedBooking = bookings[Number(trigger.dataset.booking)];
    document.querySelector('#client').textContent = selectedBooking.client;
    document.querySelector('#service').textContent = selectedBooking.service;
    document.querySelector('#detail-list').innerHTML = `<div><dt>Time</dt><dd>${selectedBooking.time}</dd></div>
      <div><dt>Booked via</dt><dd>${selectedBooking.channel}</dd></div>`;
    statusField.value = selectedBooking.status;
    detail.showModal();
  });
  document.querySelector('#save').addEventListener('click', () => {
    selectedBooking.status = statusField.value;
    detail.close();
    renderSchedule();
    schedule.querySelector(`[data-booking="${bookings.indexOf(selectedBooking)}"]`).focus();
  });
  document.querySelector('#close').addEventListener('click', () => detail.close());
  document.querySelector('#prev').addEventListener('click', () => { day--; renderSchedule(); });
  document.querySelector('#next').addEventListener('click', () => { day++; renderSchedule(); });
  document.querySelector('#reset').addEventListener('click', () => { day = 0; renderSchedule(); });
  renderSchedule();
}
