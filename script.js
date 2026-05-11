// NAVBAR EFFECT ON SCROLL
const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 60) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }
});

// REVEAL SECTIONS ON SCROLL
const revealElements = document.querySelectorAll(
  ".service-card, .gallery-img, .about-box, .booking-form"
);

const revealOnScroll = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show-element");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealElements.forEach(function (element) {
  element.classList.add("hidden-element");
  revealOnScroll.observe(element);
});

// BOOKING FORM DEMO MESSAGE
const bookingForm = document.querySelector(".booking-form");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Thank you! Your request has been received. We will contact you soon.");

  bookingForm.reset();
});