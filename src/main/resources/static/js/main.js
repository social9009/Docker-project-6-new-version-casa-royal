const nb=document.getElementById('navbar'),st=document.getElementById('scrollTop');
window.addEventListener('scroll',()=>{if(window.scrollY>80){nb.classList.add('scrolled');st.classList.add('visible');}else{nb.classList.remove('scrolled');st.classList.remove('visible');}});
const hb=document.getElementById('hamburger'),nl=document.getElementById('navLinks');
hb.addEventListener('click',()=>{const op=nl.style.display==='flex';nl.style.display=op?'none':'flex';nl.style.cssText+='flex-direction:column;position:absolute;top:65px;left:0;right:0;background:rgba(10,10,10,0.98);padding:20px 30px;gap:16px;border-bottom:1px solid rgba(255,215,0,0.15);z-index:998;';});
function cp(){const c=document.getElementById('particles');if(!c)return;for(let i=0;i<45;i++){const p=document.createElement('div');p.classList.add('particle');const sz=Math.random()*4+1;p.style.cssText=`width:${sz}px;height:${sz}px;left:${Math.random()*100}%;animation-duration:${Math.random()*18+8}s;animation-delay:${Math.random()*12}s;opacity:${Math.random()*.5+.1};background:${Math.random()>.5?'#FFD700':'#00d4aa'};`;c.appendChild(p);}}cp();
function ac(){document.querySelectorAll('.stat-num').forEach(el=>{const t=+el.getAttribute('data-target'),step=t/120;let cur=0;const ti=setInterval(()=>{cur+=step;if(cur>=t){cur=t;clearInterval(ti);}el.textContent=Math.floor(cur);},16);});}
const ho=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){ac();ho.disconnect();}});},{threshold:.5});
const hs=document.querySelector('.hero');if(hs)ho.observe(hs);
const ro=new IntersectionObserver(e=>{e.forEach((x,i)=>{if(x.isIntersecting){setTimeout(()=>x.target.classList.add('visible'),i*80);ro.unobserve(x.target);}});},{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));
function openLightbox(el){const img=el.querySelector('img'),cap=el.querySelector('.gallery-overlay span');document.getElementById('lb-img').src=img.src;document.getElementById('lb-caption').textContent=cap?cap.textContent:'';document.getElementById('lightbox').classList.add('open');document.body.style.overflow='hidden';}
function closeLightbox(){document.getElementById('lightbox').classList.remove('open');document.body.style.overflow='';}
document.getElementById('lightbox')?.addEventListener('click',function(e){if(e.target===this)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
let ct=0;const tc=document.querySelectorAll('.testi-card'),td=document.querySelectorAll('.testi-dots .dot');
function goToTesti(i){tc[ct].classList.remove('active');td[ct].classList.remove('active');ct=i;tc[ct].classList.add('active');td[ct].classList.add('active');}
setInterval(()=>goToTesti((ct+1)%tc.length),4500);
document.getElementById('contactForm')?.addEventListener('submit',function(e){e.preventDefault();const btn=this.querySelector('button[type="submit"]'),suc=document.getElementById('formSuccess');btn.textContent='Submitting...';btn.disabled=true;setTimeout(()=>{suc.style.display='block';btn.textContent='Book Free Visit';btn.disabled=false;this.reset();setTimeout(()=>suc.style.display='none',5000);},1500);});
const secs=document.querySelectorAll('section[id]');window.addEventListener('scroll',()=>{let cur='';secs.forEach(s=>{if(window.scrollY>=s.offsetTop-180)cur=s.id;});document.querySelectorAll('.nav-links a').forEach(a=>{a.style.color=a.getAttribute('href')===`#${cur}`?'var(--gold)':'';});});
document.querySelectorAll('[data-tilt]').forEach(card=>{card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(600px) rotateX(${-y*10}deg) rotateY(${x*10}deg) translateY(-8px)`;});card.addEventListener('mouseleave',()=>card.style.transform='');});
