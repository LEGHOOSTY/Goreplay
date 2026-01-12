document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section");

  function revealSections(){
    sections.forEach(sec=>{
      const pos = sec.getBoundingClientRect().top;
      if(pos < window.innerHeight - 100){
        sec.style.opacity = 1;
        sec.style.transform = "translateY(0)";
      }
    });
  }

  // Run once on load
  revealSections();

  // Run on scroll
  window.addEventListener("scroll", revealSections);

  // MENU LOGIC
  const menuBtn = document.getElementById("menuBtn");
  const menuOverlay = document.getElementById("menuOverlay");
  const menuClose = document.getElementById("menuClose");

  menuBtn.addEventListener("click", ()=>{
    menuBtn.classList.toggle("active");
    menuOverlay.classList.toggle("show");
  });

  menuClose.addEventListener("click", ()=>{
    menuBtn.classList.remove("active");
    menuOverlay.classList.remove("show");
  });

  menuOverlay.addEventListener("click",(e)=>{
    if(e.target === menuOverlay){
      menuBtn.classList.remove("active");
      menuOverlay.classList.remove("show");
    }
  });

  document.addEventListener("keydown",(e)=>{
    if(e.key === "Escape"){
      menuBtn.classList.remove("active");
      menuOverlay.classList.remove("show");
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const demoBtn = document.getElementById("demoBtn");

  if(demoBtn){
    demoBtn.addEventListener("click", () => {
      window.open(
        "https://docs.google.com/forms/d/e/1FAIpQLSf48Q6-QGWjeeqL0KwWYNy5T_nBH1f2-zWk9Vu8Nypl8TGYNg/viewform?usp=header",
        "_blank"
      );
    });
  }
});
const aadhyaLink = document.getElementById("aadhyaLink");

if(window.location.pathname === "/aadhya/"){
  aadhyaLink.removeAttribute("href");
  aadhyaLink.classList.add("active");
}