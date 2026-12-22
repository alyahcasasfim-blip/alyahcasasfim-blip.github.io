const mb=document.getElementById('mb'),menu=document.getElementById('menu'),here=document.getElementById('here');
function toggle(open){menu.hidden=!open;mb.setAttribute('aria-expanded',open);mb.textContent=open?'Fermer':'Menu'}
mb.addEventListener('click',()=>toggle(menu.hidden));
menu.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#bar'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){toggle(false);mb.focus()}});
// Indique dans la barre et le menu la rubrique en cours de lecture
const parts=[...document.querySelectorAll('[data-nav]')];
function spy(){
  let cur=parts[0];
  for(const p of parts)if(p.getBoundingClientRect().top<=110)cur=p;
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur=parts[parts.length-1];
  here.textContent=cur.dataset.nav;
  menu.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.pathname===location.pathname&&a.hash==='#'+cur.id));
}
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);spy();
// Les visuels apparaissent quand ils arrivent à l'écran
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.strip').forEach(s=>io.observe(s));
