// ── CURSOR ────────────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  cursor.style.transform=`translate(${mx-6}px,${my-6}px)`;
});
(function animRing(){
  rx+=(mx-rx-18)*.12;
  ry+=(my-ry-18)*.12;
  ring.style.transform=`translate(${rx}px,${ry}px)`;
  requestAnimationFrame(animRing);
})();

// ── PROGRESS BAR ─────────────────────────────────────────────────
const bar=document.getElementById('progress');
window.addEventListener('scroll',()=>{
  const pct=window.scrollY/(document.body.scrollHeight-window.innerHeight)*100;
  bar.style.width=pct+'%';
});

// ── NAV SCROLL ───────────────────────────────────────────────────
const nav=document.getElementById('navbar');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>60);
});

// ── PARTICLES ────────────────────────────────────────────────────
const cvs=document.getElementById('particles-canvas');
const ctx=cvs.getContext('2d');
let W,H,pts=[];
function resize(){W=cvs.width=window.innerWidth;H=cvs.height=window.innerHeight}
resize();window.addEventListener('resize',()=>{resize();initPts()});
function initPts(){
  pts=Array.from({length:70},()=>({
    x:Math.random()*W,y:Math.random()*H,
    vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,
    r:Math.random()*1.5+.5,
    a:Math.random()
  }));
}
initPts();
function drawPts(){
  ctx.clearRect(0,0,W,H);
  pts.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0)p.x=W;if(p.x>W)p.x=0;
    if(p.y<0)p.y=H;if(p.y>H)p.y=0;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(0,212,255,${p.a*.5})`;
    ctx.fill();
  });
  // connections
  for(let i=0;i<pts.length;i++)
    for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if(d<120){
        ctx.beginPath();
        ctx.moveTo(pts[i].x,pts[i].y);
        ctx.lineTo(pts[j].x,pts[j].y);
        ctx.strokeStyle=`rgba(26,115,232,${.12*(1-d/120)})`;
        ctx.lineWidth=.6;
        ctx.stroke();
      }
    }
  requestAnimationFrame(drawPts);
}
drawPts();

// ── TYPED TEXT ───────────────────────────────────────────────────
const phrases=[
  'Full Stack Web Apps.',
  'REST API Backends.',
  'Scalable Databases.',
  'IoT Solutions.',
  'Clean Code.',
];
let pi=0,ci=0,del=false;
const el=document.getElementById('typed-text');
function type(){
  const cur=phrases[pi];
  el.textContent=del?cur.slice(0,ci--):cur.slice(0,ci++);
  if(!del&&ci===cur.length+1){del=true;setTimeout(type,1400);return}
  if(del&&ci<0){del=false;pi=(pi+1)%phrases.length}
  setTimeout(type,del?45:90);
}
setTimeout(type,1200);

// ── COUNT UP ─────────────────────────────────────────────────────
function countUp(el,target){
  let n=0;
  const step=()=>{
    n+=Math.ceil(target/40);
    if(n>=target){el.textContent=target+'+';return}
    el.textContent=n;
    requestAnimationFrame(step);
  };
  step();
}
const obs1=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      document.querySelectorAll('.stat-num').forEach(el=>
        countUp(el,+el.dataset.count));
      obs1.disconnect();
    }
  });
},{threshold:.5});
obs1.observe(document.querySelector('.hero-stats'));

// ── SKILL BARS ───────────────────────────────────────────────────
const obs2=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.skill-bar-fill').forEach(bar=>{
        setTimeout(()=>bar.style.width=bar.dataset.width+'%',200);
      });
      obs2.unobserve(e.target);
    }
  });
},{threshold:.3});
const skillsVis=document.querySelector('.skills-visual');
if(skillsVis)obs2.observe(skillsVis);

// ── SCROLL REVEAL ────────────────────────────────────────────────
const obs3=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      setTimeout(()=>e.target.classList.add('visible'),i*60);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal,.timeline-item,.proj-card,.training-card').forEach(el=>obs3.observe(el));

// ── 3D TILT ON PROJECT CARDS ─────────────────────────────────────
document.querySelectorAll('.proj-card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`translateY(-10px) rotateX(${-y*8}deg) rotateY(${x*8}deg)`;
  });
  card.addEventListener('mouseleave',()=>{
    card.style.transform='';
  });
});

// ── SMOOTH SCROLL FOR NAV ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    const t=document.querySelector(a.getAttribute('href'));
    if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

