(() =>{const nav=document.getElementById('primary-nav');const toggle=document.getElementById('nav-toggle');const themeBtn=document.getElementById('theme-toggle');
  toggle && toggle.addEventListener('click',()=>{nav.style.display=nav.style.display==='flex'? 'none':'flex';});
  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=a.getAttribute('href');document.querySelector(t).scrollIntoView({behavior:'smooth'});}));
  // Theme toggle
  const applyTheme=(dark)=>{document.body.classList.toggle('theme-dark',dark); localStorage.setItem('theme',''+dark);} 
  const saved=localStorage.getItem('theme');
  if(saved==='true'){applyTheme(true);} else {applyTheme(false);} 
  themeBtn && themeBtn.addEventListener('click',()=>{const isDark=document.body.classList.contains('theme-dark'); applyTheme(!isDark); themeBtn.textContent=isDark? 'Dark':'Light';});
})();