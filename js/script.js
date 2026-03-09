AOS.init({duration:800,once:true});

const arr=["Full Stack Developer","Web Developer (Laravel)","Tech Enthusiast","Problem Solver"];
let i=0,j=0,del=false;
function type(){const t=document.getElementById("typing");t.textContent=arr[i].slice(0,j);if(!del&&j++===arr[i].length){del=true;setTimeout(type,1200);return;}if(del&&--j===0){del=false;i=(i+1)%arr.length;}setTimeout(type,del?60:100);}type();
function toggleTheme(){
  document.body.classList.toggle('light');
  const btn = document.querySelector('.theme-btn');
  if(document.body.classList.contains('light')){
    btn.textContent = '☀️';
  } else {
    btn.textContent = '🌙';
  }
}

// Set correct icon on load
window.addEventListener('DOMContentLoaded',()=>{
  const btn = document.querySelector('.theme-btn');
  if(document.body.classList.contains('light')){
    btn.textContent = '☀️';
  } else {
    btn.textContent = '🌙';
  }
});

// Drawer functions for mobile navigation
function toggleDrawer(){const drawer=document.getElementById('drawer');const overlay=getOrCreateOverlay();drawer.classList.toggle('open');overlay.classList.toggle('open');}
function closeDrawer(){const drawer=document.getElementById('drawer');const overlay=document.querySelector('.drawer-overlay');if(drawer)drawer.classList.remove('open');if(overlay)overlay.classList.remove('open');}

function getOrCreateOverlay(){let ov=document.querySelector('.drawer-overlay');if(!ov){ov=document.createElement('div');ov.className='drawer-overlay';ov.addEventListener('click',closeDrawer);document.body.appendChild(ov);}return ov}

// close drawer on Escape
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer();});

// close drawer when navigating via anchor links
document.addEventListener('click',e=>{if(e.target.tagName==='A'&&e.target.closest('.drawer')){closeDrawer();}});