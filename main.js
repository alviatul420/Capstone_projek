const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -40px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // animasi cukup sekali
    }
  });
}, observerOptions);

document.querySelectorAll(".feature-item, .quote-text").forEach(el => {
  observer.observe(el);
});

const navLinks = document.querySelectorAll(".nav-menu li a");
navLinks.forEach(link => {
  if (link.href === window.location.href) {
    link.style.color = "#2a8f85";
    link.style.fontWeight = "700";
  }
});

const loginBtn = document.querySelector(".login");
const signupBtn = document.querySelector(".signup");
const ctaBtn = document.querySelector(".cta");

if (loginBtn) loginBtn.addEventListener("click", () => {
  window.location.href = "login.html";
});

if (signupBtn) signupBtn.addEventListener("click", () => {
  window.location.href = "sign.html";
});

if (ctaBtn) ctaBtn.addEventListener("click", () => {
  window.location.href = "sign.html";
});
