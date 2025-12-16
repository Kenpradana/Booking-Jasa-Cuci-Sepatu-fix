document.addEventListener("DOMContentLoaded", function () {

  // ================= PRELOADER =================
  window.addEventListener("load", function () {
    const preloader = document.querySelector(".preloader");
    preloader?.classList.add("hidden");
  });

  // ================= PILIH PAKET =================
  const pilihButtons = document.querySelectorAll(".pilih-btn");
  const pricingCards = document.querySelectorAll(".pricing-card");

  pilihButtons.forEach((btn, index) => {
    btn.addEventListener("click", function () {
      pricingCards.forEach(card => card.classList.remove("active"));
      pricingCards[index]?.classList.add("active");

      document.querySelector("#booking")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  // ================= SMOOTH SCROLL =================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: "smooth"
        });
      }
    });
  });

  // ================= FORM =================
  const bookingForm = document.getElementById("bookingForm");
  bookingForm?.addEventListener("submit", function (e) {
    e.preventDefault();
    showToast("Booking berhasil dikirim!", "success");
    this.reset();
  });

  // ================= DATE =================
  const dateInput = document.getElementById("date");
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  // ================= NAV ACTIVE =================
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");
    let current = "";

    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 100) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href")?.substring(1) === current
      );
    });
  });

  // ================= CAROUSEL =================
  const track = document.querySelector(".carousel-track");
  const carousel = document.querySelector(".carousel");

  if (track && carousel) {
    const slides = Array.from(track.children);
    let currentIndex = 0;
    let slideInterval;

    const moveToSlide = (index) => {
      const width = slides[0].getBoundingClientRect().width;
      if (!width) return;
      track.style.transform = `translateX(-${index * width}px)`;
    };

    const startAutoSlide = () => {
      stopAutoSlide();
      slideInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        moveToSlide(currentIndex);
      }, 3000);
    };

    const stopAutoSlide = () => clearInterval(slideInterval);

    carousel.addEventListener("mouseenter", stopAutoSlide);
    carousel.addEventListener("mouseleave", startAutoSlide);

    window.addEventListener("load", () => {
      moveToSlide(0);
      startAutoSlide();
    });
  }

});

// ================= TOAST =================
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type} show`;

  setTimeout(() => toast.classList.remove("show"), 4000);
}
