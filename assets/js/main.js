(function(){
var h=document.querySelector('.hdr'),b=document.querySelector('.burger'),n=document.querySelector('.nav'),t=document.getElementById('top');
function sc(){var y=window.scrollY>40;h.classList.toggle('solid',y||h.classList.contains('menu'));if(t)t.classList.toggle('show',window.scrollY>600)}
window.addEventListener('scroll',sc,{passive:true});sc();
b.addEventListener('click',function(){var o=n.classList.toggle('open');h.classList.toggle('menu',o);b.setAttribute('aria-expanded',o);sc()});
n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');h.classList.remove('menu');sc()}});
if(t)t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll('.rv').forEach(function(el){io?io.observe(el):el.classList.add('vis')});
document.querySelectorAll('.yr').forEach(function(e){e.textContent=new Date().getFullYear()});
var f=document.getElementById('enq');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var ok=true,m=document.getElementById('msg');
function chk(id,test,txt){var el=f.elements[id],er=el.parentNode.querySelector('.err'),bad=!test(el.value.trim());el.classList.toggle('bad',bad);er.textContent=bad?txt:'';if(bad)ok=false}
chk('name',function(v){return v.length>1},'Please enter your name.');
chk('email',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)},'Please enter a valid email address.');
chk('phone',function(v){return v===''||/^[+\d\s()-]{7,}$/.test(v)},'Phone numbers may only contain digits, spaces, + ( ) -');
chk('message',function(v){return v.length>=10},'Please write at least 10 characters.');
m.className='alert'+(ok?' ok':'');m.hidden=false;
m.textContent=ok?'Demonstration only: your details passed validation, but no message was sent because this prototype has no backend connected.':'Please fix the highlighted fields and try again.';
if(ok)f.reset()})})();
