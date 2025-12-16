
```javascript
// Safe loader removal (GitHub Pages compatible)
document.addEventListener('DOMContentLoaded',()=>{
  const loader=document.getElementById('loader');
  if(loader){
    loader.style.opacity='0';
    setTimeout(()=>loader.style.display='none',600);
  }
});

// Apple fade observer
const fades=document.querySelectorAll('.apple-fade');
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('active');}
  });
},{threshold:0.3});

fades.forEach(el=>observer.observe(el));

// Parallax + scroll scrub
window.addEventListener('scroll',()=>{
  document.querySelectorAll('.apple-parallax').forEach(el=>{
    el.style.transform=`translateY(${window.scrollY*el.dataset.speed}px)`;
  });
});

// Theme toggle
const toggle=document.getElementById('themeToggle');
toggle.onclick=()=>{
  document.body.classList.toggle('light');
  document.body.classList.toggle('dark');
  toggle.textContent=document.body.classList.contains('dark')?'🌙':'☀️';
}



