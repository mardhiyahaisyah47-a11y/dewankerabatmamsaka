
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

/* ===== DATA GALERI ===== */

const galleryData = {
  kebersamaan: {
    name: "Album Kebersamaan",
    photos: [
      {
        src: "stj.jpeg",
        title: "Serah Terima Jabatan"
      },
       {
        src: "Simbolis Pengesahan Maskot.jpg",
        title: "Simbolis Pengesahan Maskot"
      },
      {
        src: "lomba.jpg",
        title: "Prestasi, Dedikasi, Kebersamaan"
      },
      {
        src: "Perform.jpg",
        title: "Tegap, Kompak, Berkarakter"
      },
      {
        src: "",
        title: "Senyum Bersama"
      },
      {
        src: "images/galeri/kebersamaan-5.jpg",
        title: "Kenangan Indah"
      },
      {
        src: "pelan.jpeg",
        title: "Keluarga Dewan Kerabat Periode 2026"
      }
    ]
  },

  latihan: {
    name: "Album Kegiatan & Latihan",
    photos: [
      {
        src: "hw-awal.jpeg",
        title: "Pembukaan HW"
      },
      {
        src: "lm.jpeg",
        title: "Latihan Semaphore"
      },
         {
        src: "Raker.jpg",
        title: "Rapat Kerja Pimpinan"
      },
      {
        src: "skt.jpg",
        title: "Syarat Kenaikan Tingkat"
      },
      {
        src: "Latihan Pioneering.jpg",
        title: "Latihan Pioneering"
      },
      {
        src: "images/galeri/latihan-5.jpg",
        title: "Mengasah Keterampilan"
      }
    ]
  },

  kemah: {
    name: "Album Perkemahan",
    photos: [
      {
        src: "images/galeri/kemah-1.jpg",
        title: "Petualangan Dimulai"
      },
      {
        src: "images/galeri/kemah-2.jpg",
        title: "Malam Kebersamaan"
      },
      {
        src: "images/galeri/kemah-3.jpg",
        title: "Cerita di Alam"
      },
      {
        src: "images/galeri/kemah-4.jpg",
        title: "Mendirikan Tenda"
      },
      {
        src: "images/galeri/kemah-5.jpg",
        title: "Api Semangat"
      },
      {
        src: "images/galeri/kemah-6.jpg",
        title: "Kenangan Perkemahan"
      }
    ]
  }
};


/* ===== ELEMENT GALERI ===== */

let currentCategory = "kebersamaan";
let currentIndex = 0;
let isTurning = false;

const currentImage = document.getElementById(
  "galleryCurrentImage"
);

const previousImage = document.getElementById(
  "galleryPrevImage"
);

const page = document.getElementById(
  "galleryPage"
);

const photoTitle = document.getElementById(
  "galleryPhotoTitle"
);

const pageNumber = document.getElementById(
  "galleryPageNumber"
);


/* ===== UPDATE FOTO ===== */

function updateGallery() {
  const album = galleryData[currentCategory];
  const photos = album.photos;

  const currentPhoto = photos[currentIndex];

  // Foto halaman kanan
  currentImage.src = currentPhoto.src;
  currentImage.alt = currentPhoto.title;

  photoTitle.textContent = currentPhoto.title;

  // Nomor halaman
  pageNumber.textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    String(photos.length).padStart(2, "0");

  // Foto halaman kiri
  const previousIndex =
    (currentIndex - 1 + photos.length) % photos.length;

  previousImage.src = photos[previousIndex].src;
  previousImage.alt = photos[previousIndex].title;
}


/* ===== PINDAH HALAMAN ===== */

function changePhoto(direction) {
  if (isTurning) return;

  isTurning = true;

  page.classList.remove(
    "turn-next",
    "turn-prev"
  );

  // Mengulang animasi
  void page.offsetWidth;

  page.classList.add(
    direction === 1
      ? "turn-next"
      : "turn-prev"
  );

  setTimeout(() => {
    const photos =
      galleryData[currentCategory].photos;

    currentIndex =
      (currentIndex + direction + photos.length) %
      photos.length;

    updateGallery();

    page.classList.remove(
      "turn-next",
      "turn-prev"
    );

    isTurning = false;
  }, 400);
}


/* ===== TOMBOL NAVIGASI ===== */

document.getElementById("galleryNext")
  .addEventListener("click", () => {
    changePhoto(1);
  });

document.getElementById("galleryPrev")
  .addEventListener("click", () => {
    changePhoto(-1);
  });


/* ===== KLIK HALAMAN BUKU ===== */

page.addEventListener("click", (event) => {
  if (event.target.closest(".page-caption")) {
    return;
  }

  changePhoto(1);
});


/* ===== GANTI ALBUM ===== */

document.querySelectorAll(".gallery-tab")
  .forEach((tab) => {

    tab.addEventListener("click", () => {
      if (isTurning) return;

      document.querySelector(
        ".gallery-tab.active"
      )?.classList.remove("active");

      tab.classList.add("active");

      // Ganti album
      currentCategory = tab.dataset.category;

      // Mulai dari halaman pertama
      currentIndex = 0;

      updateGallery();
    });

  });


/* ===== TAMPILKAN ALBUM PERTAMA ===== */

updateGallery();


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
