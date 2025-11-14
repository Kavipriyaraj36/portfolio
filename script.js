// small helpers: set year, smooth scroll, theme toggle
document.getElementById('year').textContent = new Date().getFullYear();


// smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
a.addEventListener('click', e=>{
const href = a.getAttribute('href');
if(href.length>1){
e.preventDefault();
const el = document.querySelector(href);
if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
})
});


// theme toggle (stores preference in localStorage)
const btn = document.getElementById('themeToggle');
const root = document.documentElement;
function applyTheme(t){
if(t==='light') root.classList.add('light');
else root.classList.remove('light');
btn.textContent = t==='light' ? '🌞' : '🌙';
}
const saved = localStorage.getItem('theme') || 'dark';
applyTheme(saved);
btn.addEventListener('click', ()=>{
const next = root.classList.contains('light') ? 'dark' : 'light';
applyTheme(next);
localStorage.setItem('theme', next);
});