const menuToggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav"),navLinks=document.querySelectorAll(".nav a"),back=document.getElementById("backToTop");
menuToggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",open);menuToggle.textContent=open?"×":"☰"});
navLinks.forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle?.setAttribute("aria-expanded","false");if(menuToggle)menuToggle.textContent="☰"}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("visible")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const sections=[...document.querySelectorAll("main section[id]")];
const setActive=()=>{const y=window.scrollY+160;let current=sections[0]?.id;sections.forEach(s=>{if(y>=s.offsetTop)current=s.id});navLinks.forEach(l=>l.classList.toggle("active",l.getAttribute("href")===`#${current}`))};
window.addEventListener("scroll",()=>{setActive();back.style.display=window.scrollY>500?"grid":"none"},{passive:true});
back.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));setActive();
