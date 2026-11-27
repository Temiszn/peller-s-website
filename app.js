git add .
git commit -m "Integrate Vercel Analytics for visitor tracking"
git push origin main'use strict';
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
const overlay=document.querySelector('#full-menu');
function closeMenu(){if(overlay.open)overlay.close();}
menu.addEventListener('click',()=>{overlay.showModal();menu.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';});
overlay.querySelector('[data-close-menu]').addEventListener('click',closeMenu);
overlay.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
overlay.addEventListener('close',()=>{menu.setAttribute('aria-expanded','false');document.body.style.overflow='';});
menu.setAttribute('aria-controls','full-menu');
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));const active=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id));}}),{rootMargin:'-20% 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(el=>active.observe(el));}
const stage=document.querySelector('.hero-stage');if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();stage.style.setProperty('--mx',`${(e.clientX-r.left-r.width/2)*.035}px`);stage.style.setProperty('--my',`${(e.clientY-r.top-r.height/2)*.025}px`);});stage.addEventListener('pointerleave',()=>{stage.style.setProperty('--mx','0px');stage.style.setProperty('--my','0px');});}
// Set a management-approved endpoint before public launch. Preview never transmits data.
const form=document.querySelector('#contact-form');form.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('#form-status');status.textContent='Enquiry prepared in preview. No message was sent. Management contact integration is pending.';});

const chapters=[['Where it starts.','Space for the approved origin story, early experiences and the moments that shaped the creator.'],['Making connections.','Space for verified career milestones, memorable streams and community highlights.'],['The next chapter.','Space for management-approved ambitions, projects and upcoming experiences.']];
document.querySelectorAll('[data-chapter]').forEach(btn=>btn.addEventListener('click',()=>{const i=Number(btn.dataset.chapter);document.querySelectorAll('[data-chapter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelector('#chapter-number').textContent='0'+(i+1);document.querySelector('#chapter-title').textContent=chapters[i][0];document.querySelector('#chapter-copy').textContent=chapters[i][1];}));
const track=document.querySelector('.tv-track');const move=dir=>track.scrollBy({left:dir*(track.firstElementChild.offsetWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});document.querySelector('#tv-prev').onclick=()=>move(-1);document.querySelector('#tv-next').onclick=()=>move(1);
const media=document.querySelector('#media-dialog'),player=document.querySelector('#media-player');
// Add approved local video paths here, e.g. 1: 'assets/live.mp4'.
const mediaSources={};
document.querySelectorAll('[data-media]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('#media-title').textContent=btn.dataset.title;player.replaceChildren();const src=mediaSources[btn.dataset.media];if(src){const video=document.createElement('video');video.src=src;video.controls=true;video.playsInline=true;player.append(video);}else{const p=document.createElement('p');p.textContent='Official media will appear here once supplied by management.';player.append(p);}media.showModal();}));media.querySelector('.dialog-close').onclick=()=>media.close();media.addEventListener('close',()=>player.replaceChildren());
function progress(){const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--progress',`${max>0?scrollY/max*100:0}%`);}addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
const copy=document.querySelector('#copy-enquiry');form.addEventListener('submit',()=>{copy.hidden=false;});copy.addEventListener('click',async()=>{const data=new FormData(form);const msg=Array.from(data,([k,v])=>`${k}: ${v}`).join('\n');try{await navigator.clipboard.writeText(msg);document.querySelector('#form-status').textContent='Enquiry copied. No message was sent.';}catch{document.querySelector('#form-status').textContent='Clipboard unavailable. Please copy your enquiry manually.';}});
