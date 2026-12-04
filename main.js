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
const v=document.querySelector('video:not(#torus-video)');if(v&&!calm)v.play().catch(()=>{});
const film=document.getElementById('torus-film');
if(film){
  const vid=document.getElementById('torus-video');
  const playBtn=document.getElementById('torus-play');
  const muteBtn=document.getElementById('torus-mute');
  const vol=document.getElementById('torus-vol');
  const prog=document.getElementById('torus-prog');
  const timeEl=document.getElementById('torus-time');
  const fsBtn=document.getElementById('torus-fs');
  const fmt=t=>{const s=Math.floor(t||0);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
  const playIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const pauseIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
  const volOnIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
  const volOffIcon='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0021 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
  const syncUI=()=>{
    const playing=!vid.paused&&!vid.ended;
    film.classList.toggle('is-playing',playing);
    playBtn.innerHTML=playing?pauseIcon:playIcon;
    playBtn.setAttribute('aria-label',playing?'Pause':'Play');
    muteBtn.innerHTML=vid.muted||vid.volume===0?volOffIcon:volOnIcon;
    timeEl.textContent=`${fmt(vid.currentTime)} / ${fmt(vid.duration)}`;
    if(vid.duration)prog.value=(vid.currentTime/vid.duration)*100;
  };
  let isHovering=false,manualPause=false;
  const safePlay=()=>{
    const p=vid.play();
    if(p&&typeof p.catch==='function')p.catch(()=>{});
  };
  const togglePlay=()=>{
    if(vid.paused){manualPause=false;safePlay();}
    else{manualPause=true;vid.pause();}
  };
  film.addEventListener('mouseenter',()=>{
    isHovering=true;
    if(!manualPause&&vid.paused)safePlay();
  });
  film.addEventListener('mouseleave',()=>{
    isHovering=false;
    manualPause=false;
    if(!vid.paused)vid.pause();
  });
  vid.addEventListener('click',togglePlay);
  playBtn.addEventListener('click',e=>{e.stopPropagation();togglePlay()});
  muteBtn.addEventListener('click',e=>{e.stopPropagation();vid.muted=!vid.muted;if(!vid.muted&&vid.volume===0)vid.volume=1;vol.value=vid.muted?0:vid.volume;syncUI()});
  vol.addEventListener('input',e=>{e.stopPropagation();vid.volume=+vol.value;vid.muted=vid.volume===0;syncUI()});
  prog.addEventListener('input',e=>{e.stopPropagation();if(vid.duration)vid.currentTime=(+prog.value/100)*vid.duration});
  fsBtn.addEventListener('click',e=>{e.stopPropagation();document.fullscreenElement?document.exitFullscreen():film.requestFullscreen?.()});
  ['play','pause','timeupdate','loadedmetadata','volumechange'].forEach(ev=>vid.addEventListener(ev,syncUI));
}

const bSearchBtn=document.getElementById('blog-search-btn');
const bSearchBox=document.getElementById('blog-search-box');
const bSearchInput=document.getElementById('blog-search-input');
if(bSearchBtn&&bSearchBox&&bSearchInput){
  bSearchBtn.addEventListener('click',()=>{bSearchBox.classList.toggle('open');if(bSearchBox.classList.contains('open'))bSearchInput.focus()});
  bSearchInput.addEventListener('input',()=>{
    const q=bSearchInput.value.trim().toLowerCase();
    document.querySelectorAll('.blog-card').forEach(c=>{
      c.style.display=c.dataset.search.includes(q)?'':'none';
    });
  });
}
