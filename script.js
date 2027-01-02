document.querySelectorAll('.tabs button').forEach(function(b){
b.addEventListener('click',function(){
document.querySelectorAll('.tabs button').forEach(function(x){x.classList.remove('active')});
document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('active')});
b.classList.add('active');
document.getElementById(b.dataset.tab).classList.add('active');
});
});
document.querySelectorAll('.cmd button').forEach(function(b){
b.addEventListener('click',function(){
var t=b.parentElement.querySelector('code').innerText;
navigator.clipboard.writeText(t).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)});
});
});

var cards=document.querySelectorAll('.card');
cards.forEach(function(c,i){c.classList.add('reveal', i%2?'right':'left')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}})},{threshold:.12});
cards.forEach(function(c){io.observe(c)});
var toTop=document.getElementById('toTop');
window.addEventListener('scroll',function(){toTop.classList.toggle('show',window.scrollY>300)});
toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
// word level fallback for English mode
