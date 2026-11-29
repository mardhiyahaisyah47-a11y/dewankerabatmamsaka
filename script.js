
/* =========================================
   DEWAN KERABAT MAMSAKA
   INTERACTIVE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // LOADING SCREEN
  // =====================================

  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 700);
  });

  // Backup loader jika load lambat
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 3000);

  // =====================================
  // NAVBAR SCROLL
  // =====================================

  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

  });

  // =====================================
  // MOBILE MENU
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");
    document.body.classList.toggle("no-scroll");

  });

  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      navMenu.classList.remove("open");
      document.body.classList.remove("no-scroll");

    });

  });

  // =====================================
  // DARK MODE
  // =====================================

  const themeToggle = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("dkm-theme");

  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  updateThemeIcon();

  themeToggle.addEventListener("click", () => {

    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
      "data-theme",
      newTheme
    );

    localStorage.setItem("dkm-theme", newTheme);

    updateThemeIcon();

  });

  function updateThemeIcon() {

    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    themeToggle.textContent =
      currentTheme === "dark" ? "☀" : "☾";

  }

  // =====================================
  // REVEAL ANIMATION
  // =====================================

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // =====================================
  // ACTIVE NAVIGATION
  // =====================================

  const sections = document.querySelectorAll("main section[id]");

  const navObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navLinks.forEach(link => {
            link.classList.remove("active");
          });

          const activeLink = document.querySelector(
            `.nav-link[href="#${entry.target.id}"]`
          );

          if (activeLink) {
            activeLink.classList.add("active");
          }

        }

      });

    },
    {
      rootMargin: "-30% 0px -60% 0px"
    }
  );

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // =====================================
  // ACHIEVEMENT TABS
  // =====================================

  const achievementTabs =
    document.querySelectorAll(".achievement-tab");

  const achievementContents =
    document.querySelectorAll(".achievement-content");

  achievementTabs.forEach(tab => {

    tab.addEventListener("click", () => {

      achievementTabs.forEach(item => {
        item.classList.remove("active");
      });

      achievementContents.forEach(content => {
        content.classList.add("hidden");
      });

      tab.classList.add("active");

      const target = document.getElementById(
        tab.dataset.tab
      );

      target.classList.remove("hidden");

    });

  });

  // =====================================
  // GALLERY FILTER
  // =====================================

  const galleryFilters =
    document.querySelectorAll(".gallery-filter");

  const galleryItems =
    document.querySelectorAll(".gallery-item");

  galleryFilters.forEach(filter => {

    filter.addEventListener("click", () => {

      galleryFilters.forEach(button => {
        button.classList.remove("active");
      });

      filter.classList.add("active");

      const category = filter.dataset.filter;

      galleryItems.forEach(item => {

        const matches =
          category === "all" ||
          item.dataset.category === category;

        if (matches) {

          item.style.display = "block";

          item.animate(
            [
              { opacity: 0, transform: "translateY(15px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            {
              duration: 350,
              easing: "ease"
            }
          );

        } else {

          item.style.display = "none";

        }

      });

    });

  });

  // =====================================
  // PHOTO LIGHTBOX
  // =====================================

  const lightbox =
    document.getElementById("lightbox");

  const lightboxImage =
    document.getElementById("lightboxImage");

  const lightboxClose =
    document.getElementById("lightboxClose");

  galleryItems.forEach(item => {

    item.addEventListener("click", () => {

      const image = item.querySelector("img");

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      lightbox.classList.add("active");

      document.body.classList.add("no-scroll");

    });

  });

  function closeLightbox() {

    lightbox.classList.remove("active");
    document.body.classList.remove("no-scroll");

    lightboxImage.src = "";

  }

  lightboxClose.addEventListener(
    "click",
    closeLightbox
  );

  lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeLightbox();

      navMenu.classList.remove("open");
      document.body.classList.remove("no-scroll");

    }

  });

  // =====================================
  // IMAGE FALLBACK
  // =====================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.style.background = "#78624a";
      img.style.minHeight = "150px";

    });

  });

  // =====================================
  // FOOTER YEAR
  // =====================================

  const footerYear = document.querySelector(".footer-bottom");

  if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace(
      "2026",
      new Date().getFullYear()
    );
  }

  console.log(
    "Dewan Kerabat Mamsaka website berhasil dimuat. ⚜️"
  );

});
