// Countdown to the wedding date/time in index.html (including its UTC offset).
(() => {
  const date = document.getElementById('wedding-date');
  const grid = document.querySelector('.countdown-grid');
  const message = document.getElementById('countdown-message');
  const fields = ['days', 'hours', 'minutes', 'seconds'].map(
    name => document.getElementById(`count-${name}`)
  );
  if (!date || !grid || !message || fields.some(field => !field)) return;

  const target = Date.parse(date.dateTime);
  if (!Number.isFinite(target)) return;
  grid.hidden = false;

  function update() {
    const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
    const values = [
      Math.floor(remaining / 86400),
      Math.floor(remaining % 86400 / 3600),
      Math.floor(remaining % 3600 / 60),
      remaining % 60
    ];
    fields.forEach((field, index) => {
      field.textContent = String(values[index]).padStart(2, '0');
    });
    if (remaining === 0) {
      message.textContent = document.documentElement.lang === 'en'
        ? 'Our wedding day has arrived!'
        : 'Η ημέρα του γάμου μας έφτασε!';
      return false;
    }
    return true;
  }

  document.addEventListener('wedding:languagechange', update);

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
})();
