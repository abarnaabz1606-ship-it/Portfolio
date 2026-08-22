/* ============================
   LOADER
============================ */
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("fade");
  }, 1500);
});

/* ============================
   CUSTOM CURSOR
============================ */
const dot  = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener("mousemove", e => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.left = mouseX + "px";
  dot.style.top  = mouseY + "px";
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + "px";
  ring.style.top  = ringY + "px";
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a, button, .tilt-card, .nav-resume-btn").forEach(el => {
  el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
});

/* ============================
   NAVBAR SCROLL
============================ */
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.style.background = "rgba(5,6,15,0.96)";
  } else {
    header.style.background = "rgba(5,6,15,0.6)";
  }
});

/* ============================
   ACTIVE NAV LINKS
============================ */
const sections  = document.querySelectorAll("section[id]");
const navLinks  = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 130) current = s.id;
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});

/* ============================
   HAMBURGER MENU
============================ */
const hamburger  = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

document.querySelectorAll(".mob-link").forEach(link => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

/* ============================
   SCROLL REVEAL
============================ */
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================
   TYPEWRITER EFFECT
============================ */
const words = ["UI / UX Designer", "Frontend Developer", "Creative Thinker"];
let wIdx = 0, cIdx = 0, deleting = false;
const typeEl = document.getElementById("typeTarget");

function type() {
  const word = words[wIdx];
  if (!deleting) {
    typeEl.textContent = word.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typeEl.textContent = word.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
    }
  }
  setTimeout(type, deleting ? 50 : 80);
}
setTimeout(type, 2200);

/* ============================
   SCROLL TO TOP
============================ */
const topBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 500);
});
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ============================
   3D TILT EFFECT
============================ */
document.querySelectorAll(".tilt-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect  = card.getBoundingClientRect();
    const x     = (e.clientX - rect.left) / rect.width  - 0.5;
    const y     = (e.clientY - rect.top)  / rect.height - 0.5;
    const rotX  = y * -10;
    const rotY  = x *  10;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(800px) rotateX(0) rotateY(0) scale(1)";
    card.style.transition = "transform 0.5s ease";
  });
  card.addEventListener("mouseenter", () => {
    card.style.transition = "none";
  });
});