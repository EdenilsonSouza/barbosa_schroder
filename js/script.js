
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => menu.classList.toggle("active"));
  document.querySelectorAll(".menu a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("active"));
  });
}

// Carrossel de depoimentos
const cards = document.querySelectorAll(".testimonial-card");
const prev = document.querySelector(".carousel-btn.prev");
const next = document.querySelector(".carousel-btn.next");
let current = 0;

function showCard(index){
  cards.forEach((c,i)=>c.classList.toggle("active", i===index));
}
if(cards.length){
  showCard(current);
  next?.addEventListener("click", ()=>{
    current = (current + 1) % cards.length;
    showCard(current);
  });
  prev?.addEventListener("click", ()=>{
    current = (current - 1 + cards.length) % cards.length;
    showCard(current);
  });
}
