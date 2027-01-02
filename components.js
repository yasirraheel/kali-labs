// Shared components: header, favicon, title - one place for whole site
(function(){
  var fav=document.createElement('link');fav.rel='icon';
  fav.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#116466"/><text x="32" y="42" font-family="Arial" font-size="28" font-weight="bold" fill="#FFCB9A" text-anchor="middle">KL</text></svg>');
  document.head.appendChild(fav);
  if(document.title.indexOf('Kali Lab')===-1)document.title=document.title+' - Kali Lab';
  var bar=document.querySelector('.topbar');
  if(bar){bar.innerHTML='<a class="brand" href="./" title="Home"><span class="mark">KL</span><span>Kali Lab</span></a><select class="lang-select" aria-label="Language"><option value="ur">Urdu</option><option value="en">English</option></select><a class="topnote-link" href="security-plus.html">Security+ Blueprint</a>';}
})();
