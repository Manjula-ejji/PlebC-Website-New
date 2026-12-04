const $=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target;el.classList.add('in');io.unobserve(el);
  if(el.dataset.count&&!calm){const end=+el.dataset.count,suf=el.dataset.suffix||'';let t0;
    requestAnimationFrame(function f(t){t0??=t;const p=Math.min((t-t0)/1400,1);
      el.textContent=Math.round(end*(1-(1-p)**3))+suf;if(p<1)requestAnimationFrame(f)})}
}),{threshold:.12});
$('.rv,[data-count]').forEach(el=>io.observe(el));
$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
  c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
const bar=document.querySelector('.bar'),line=document.querySelector('.line');
function onScroll(){
  const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-h.clientHeight)||0})`;
  if(line){const r=line.getBoundingClientRect();line.querySelector('i').style.transform=`scaleY(${Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height))})`}
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const nav=document.querySelector('nav'),menu=document.querySelector('.menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>nav.classList.remove('open');
$('[role=tab]').forEach(b=>b.onclick=()=>$('[role=tab]').forEach(o=>{const on=o===b;o.setAttribute('aria-selected',on);document.getElementById(o.getAttribute('aria-controls')).hidden=!on}));
const v=document.querySelector('video');if(v&&!calm)v.play().catch(()=>{});
