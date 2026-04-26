// Common JS for page transitions, mobile menu, modal, whatsapp and form handling
document.addEventListener("DOMContentLoaded", () => {
  // simple fade-in for pages
  document
    .querySelectorAll(".fade-page")
    .forEach((el) => el.setAttribute("data-visible", "true"));

  // mobile menu toggle
  window.toggleMobileMenu = function () {
    const nav = document.querySelector(".nav");
    if (!nav) return;
    if (nav.style.display === "flex") {
      nav.style.display = "none";
    } else {
      nav.style.display = "flex";
      nav.style.flexDirection = "column";
      nav.style.background = "rgba(0,0,0,0.6)";
      nav.style.position = "absolute";
      nav.style.top = "64px";
      nav.style.right = "20px";
      nav.style.padding = "10px";
      borderRadius = "10px";
    }
  };

  // video modal
  const videoBtn = document.getElementById("videoTourBtn");
  const modal = document.getElementById("videoModal");
  if (videoBtn && modal) {
    videoBtn.addEventListener("click", () => {
      modal.style.display = "flex";
      modal.querySelector("iframe").src =
        "https://www.youtube.com/embed/ysz5S6PUM-U?autoplay=1";
      modal.setAttribute("aria-hidden", "false");
    });
  }
  window.closeModal = function () {
    if (modal) {
      modal.style.display = "none";
      modal.querySelector("iframe").src = "";
      modal.setAttribute("aria-hidden", "true");
    }
  };

  // WhatsApp buttons
  document
    .querySelectorAll("#whatsappBtn, .floating-whatsapp")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        const number = "905xxxxxxxxx"; // <- replace with your number
        window.open("https://wa.me/" + number, "_blank");
      });
    });

  // Contact form handling (on iletisim.html)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const device = document.getElementById("device").value;
      const message = document.getElementById("message").value.trim();
      const formMsg = document.getElementById("formMsg");
      if (!name || !phone) {
        formMsg.textContent = "Lütfen ad ve telefon girin.";
        formMsg.style.color = "salmon";
        return;
      }
      // build message with device-based extra text
      let text = `Merhaba HK İletişim!%0AAd: ${encodeURIComponent(
        name
      )}%0ATelefon: ${encodeURIComponent(phone)}%0ACihaz: ${encodeURIComponent(
        device
      )}%0AMesaj: ${encodeURIComponent(message)}`;
      if (device === "telefon") text += "%0ATalep: Telefon tamiri";
      else if (device === "tablet") text += "%0ATalep: Tablet servisi";
      else text += "%0ATalep: Bilgisayar bakımı";

      // confirmation modal-like prompt
      if (
        !confirm("Talebiniz WhatsApp üzerinden gönderilecek. Devam edilsin mi?")
      )
        return;
      const number = "905316624545"; // <- replace with your number
      const url = `https://wa.me/${number}?text=${text}`;
      formMsg.textContent = "WhatsApp yönlendiriliyor...";
      formMsg.style.color =
        getComputedStyle(document.documentElement).getPropertyValue(
          "--accent-2"
        ) || "#25d366";
      setTimeout(() => {
        window.open(url, "_blank");
        contactForm.reset();
      }, 700);
    });
  }

  // simple GSAP entrance animations if available
  if (window.gsap) {
    gsap.from(".logo", { y: -20, opacity: 0, duration: 0.8 });
    gsap.from(".hero-title", { y: 20, opacity: 0, duration: 0.9, delay: 0.2 });
    gsap.from(".card", {
      y: 30,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      delay: 0.3,
    });
    gsap.to(".floating-card", {
      y: -8,
      duration: 2.8,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    gsap.from(".m-item", {
      scale: 0.98,
      opacity: 0,
      stagger: 0.08,
      duration: 0.8,
    });
  }

  // small interactive tilt on cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateX(${-y * 6}deg) rotateY(${
        x * 6
      }deg) translateY(-8px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
});
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-btn");

// Tüm galeri resimlerini seç
document.querySelectorAll(".m-item img").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.remove("hidden");
  });
});

// Kapatma
closeBtn.addEventListener("click", () => {
  lightbox.classList.add("hidden");
});

// Işık kutusunun dışında tıklanırsa kapat
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.add("hidden");
  }
});
const fadeEls = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.dataset.visible = "true";
    }
  });
});
fadeEls.forEach((el) => observer.observe(el));
