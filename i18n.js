function setLang(lang){
  localStorage.setItem('kali-lang',lang);
  var sel=document.querySelector('.lang-select'); if(sel) sel.value=lang;
  document.querySelectorAll('[data-en]').forEach(function(el){
    el.textContent = (lang==='en') ? el.getAttribute('data-en') : el.getAttribute('data-ur');
  });
}
var sel=document.querySelector('.lang-select'); if(sel) sel.addEventListener('change',function(){setLang(sel.value)});
setLang(localStorage.getItem('kali-lang')||'ur');
document.addEventListener('DOMContentLoaded',function(){var sel=document.querySelector('.lang-select');if(sel&&!sel.dataset.bound){sel.dataset.bound='1';sel.addEventListener('change',function(){setLang(sel.value)});}setLang(localStorage.getItem('kali-lang')||'ur');});
