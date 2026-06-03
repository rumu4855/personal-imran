// Swiper Slider
if (document.querySelector(".mySwiper")) {
  new Swiper(".mySwiper", {
    loop: true,
    autoplay: {
      delay: 3000,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}

// Live Clock
function updateClock() {
  const clock = document.getElementById("clock");

  if (clock) {
    const now = new Date();

    clock.innerHTML =
      now.toLocaleDateString() +
      " | " +
      now.toLocaleTimeString();
  }
}

// Load Navbar
fetch("/src/components/navbar.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("navbar").innerHTML = data;

    // Clock Start
    updateClock();
    setInterval(updateClock, 1000);

    // Mobile Menu Toggle
    const menuBtn = document.getElementById("menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });
    }
  })
  .catch((err) => console.log(err));