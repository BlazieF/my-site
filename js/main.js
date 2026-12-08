// Страницы доступны по адресам каталогов, без index.html.
if (location.pathname.endsWith('/index.html')) {
  history.replaceState(history.state, '', location.pathname.slice(0, -'index.html'.length) + location.search + location.hash);
}

const burger = document.querySelector('.burger');
const menu = document.querySelector('#site-nav');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });
}

// Игровая дата: один реальный месяц равен одному году в Эрвальде.
const dateEl = document.getElementById('rp-year');
if (dateEl) {
  const now = new Date();
  const year = 412 + (now.getFullYear() - 2024) * 12 + now.getMonth();
  dateEl.textContent = year + ' год от Основания';
}

// Анкета собирается локально и не отправляется на сервер.
const form = document.getElementById('apply');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  document.getElementById('anketa').textContent = `**Анкета гражданина Эрвальда**\nИмя персонажа: ${data.name}\nВозраст: ${data.age}\nСословие: ${data.class}\nБиография: ${data.bio}\nDiscord: ${data.discord}`;
  document.getElementById('result').style.display = 'block';
  document.getElementById('copy-status').textContent = '';
});
const copy = document.getElementById('copy');
if (copy) copy.addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(document.getElementById('anketa').textContent);
    status.textContent = 'Анкета скопирована.';
  } catch {
    status.textContent = 'Не удалось скопировать автоматически. Выделите текст анкеты и скопируйте его вручную.';
  }
});
