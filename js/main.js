// Главная страница доступна по адресу каталога, без index.html.
if (location.pathname.endsWith('/index.html')) {
  history.replaceState(history.state, '', location.pathname.slice(0, -'index.html'.length) + location.search + location.hash);
}

// Меню на телефоне
const burger=document.querySelector('.burger'),menu=document.querySelector('nav');
if(burger)burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});

// Игровая дата: 1 реальный месяц = 1 год в Эрвальде
const dateEl=document.getElementById('rp-year');
if(dateEl){const n=new Date(),m=(n.getFullYear()-2024)*12+n.getMonth(),year=412+m;dateEl.textContent=year+' год от Основания';const stat=document.getElementById('rp-year-stat');if(stat)stat.textContent=year}

// Анкета: собираем текст для копирования в Discord
const form=document.getElementById('apply');
if(form)form.addEventListener('submit',e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(form));
 const text=`**Анкета гражданина Эрвальда**\nИмя персонажа: ${d.name}\nВозраст: ${d.age}\nСословие: ${d.class}\nБиография: ${d.bio}\nDiscord: ${d.discord}`;
 document.getElementById('anketa').textContent=text;
 document.getElementById('result').style.display='block';
});
const copy=document.getElementById('copy');
if(copy)copy.addEventListener('click',()=>{
 navigator.clipboard.writeText(document.getElementById('anketa').textContent).then(()=>{copy.textContent='Скопировано'})
});
