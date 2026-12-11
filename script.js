// Loader
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 900);
});

// Year
document.getElementById('yr').textContent = new Date().getFullYear();

// Sticky nav
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll); onScroll();

// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  menu.classList.toggle('open');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open'); menu.classList.remove('open');
}));

// Scroll reveal with stagger
const items = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const sibs = [...e.target.parentElement.children].filter(c => c.classList.contains('reveal'));
      e.target.style.transitionDelay = (sibs.indexOf(e.target) * 90) + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });
items.forEach(el => io.observe(el));

// Counters
const counters = document.querySelectorAll('[data-count]');
const co = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, dur = 1800, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick); else el.textContent = end;
    };
    requestAnimationFrame(tick);
    co.unobserve(el);
  });
}, { threshold: .6 });
counters.forEach(c => co.observe(c));

// Cursor glow
const glow = document.getElementById('glow');
window.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// 3D tilt on cards
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

// Hero parallax
const orb = document.querySelector('.hero-art');
window.addEventListener('mousemove', e => {
  if (!orb) return;
  const x = (e.clientX / innerWidth - .5) * 18;
  const y = (e.clientY / innerHeight - .5) * 18;
  document.querySelectorAll('.blob').forEach((b, i) => {
    b.style.translate = `${x * (i + 1)}px ${y * (i + 1)}px`;
  });
});

// Scroll progress + back to top
const bar=document.getElementById('progress'), tt=document.getElementById('toTop');
window.addEventListener('scroll',()=>{
  const h=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=(scrollY/h*100)+'%';
  tt.classList.toggle('show',scrollY>600);
});
tt.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// Gold sparkle particles in hero
(function(){
  const c=document.getElementById('sparkles'); if(!c) return;
  const x=c.getContext('2d'); let w,h,ps=[];
  const fit=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};
  fit(); addEventListener('resize',fit);
  const cols=['217,165,33','242,212,27','255,255,255','111,180,58'];
  for(let i=0;i<70;i++) ps.push({x:Math.random()*2000,y:Math.random()*1200,r:Math.random()*2.2+.6,s:Math.random()*.5+.15,a:Math.random(),d:Math.random()*.02+.005,c:cols[i%4]});
  (function draw(){
    x.clearRect(0,0,w,h);
    ps.forEach(p=>{
      p.y-=p.s; p.a+=p.d; if(p.y<-10){p.y=h+10;p.x=Math.random()*w}
      const o=Math.abs(Math.sin(p.a));
      x.beginPath(); x.arc(p.x%w,p.y,p.r,0,6.283);
      x.fillStyle=`rgba(${p.c},${o*.85})`; x.shadowColor=`rgba(${p.c},1)`; x.shadowBlur=10; x.fill();
    });
    requestAnimationFrame(draw);
  })();
})();
