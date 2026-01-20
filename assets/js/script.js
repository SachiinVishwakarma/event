// Mobile menu toggle
const menuBtn = document.querySelector(".menuBtn");
const navList = document.querySelector("nav ul");

if (menuBtn && navList) {
  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
  });
}

// Smooth scroll for in-page anchors (optional)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Fake form submit message (frontend only)
const regForm = document.querySelector("#regForm");
if (regForm) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("✅ Registration Successful! We'll contact you soon.");
    regForm.reset();
  });
}
