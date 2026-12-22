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
// Les autocollants se décollent et se déplacent à la souris
document.querySelectorAll('.stk').forEach(s=>{
  let x=0,y=0,a=0,sx,sy,moved=false;
  s.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button)return;e.preventDefault();moved=false;s.classList.add('held');s.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY});
  s.addEventListener('pointermove',e=>{if(!s.classList.contains('held'))return;
    const r=-parseFloat(getComputedStyle(s).getPropertyValue('--r'))*Math.PI/180,dx=e.clientX-sx,dy=e.clientY-sy;
    if(Math.abs(dx)+Math.abs(dy)>2)moved=true;
    x+=dx*Math.cos(r)-dy*Math.sin(r);y+=dx*Math.sin(r)+dy*Math.cos(r);sx=e.clientX;sy=e.clientY;
    s.style.setProperty('--x',x+'px');s.style.setProperty('--y',y+'px')});
  const end=()=>s.classList.remove('held');s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end);
  s.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}});
});
