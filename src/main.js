import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const galleryContent = {
  homes: {
    title: "Տան ինտերիեր",
    category: "ԲՆԱԿԵԼԻ ՏԱՐԱԾՔ",
    images: [
      { src: "home-01.jpg", alt: "Բնակելի ինտերիերի հյուրասենյակ՝ բնական երանգներով" },
      { src: "home-02.jpg", alt: "Հյուրասենյակի և ճաշասենյակի համադրված տարածք" },
      { src: "home-03.jpg", alt: "Ճաշասեղանի և լուսավորության մանրամասներ" },
      { src: "home-04.jpg", alt: "Հյուրասենյակի հեռուստացույցի գոտի" },
      { src: "home-05.jpg", alt: "Խոհանոցի և նախաճաշի գոտու լուծում" },
      { src: "home-06.jpg", alt: "Ննջասենյակի և հանգստի հատվածի լուծում" },
      { src: "home-07.jpg", alt: "Ննջասենյակի ինտերիեր՝ փայտե մակերեսներով" },
      { src: "home-08.jpg", alt: "Տարածքի փայտե բաժանարար և լուսավորություն" },
      { src: "home-09.jpg", alt: "Խոհանոցի ընդհանուր տեսք" },
      { src: "home-10.jpg", alt: "Խոհանոցի և ճաշասենյակի միացյալ հատված" },
      { src: "home-11.jpg", alt: "Հյուրասենյակի հանգստի գոտի" },
      { src: "home-12.jpg", alt: "Ճաշասենյակի կահավորանքի մանրամասներ" },
      { src: "home-13.jpg", alt: "Ներքին տարածքի անցումային գոտի" },
      { src: "home-14.jpg", alt: "Հյուրասենյակի պատի և կահույքի լուծում" },
      { src: "home-15.jpg", alt: "Բնակելի տարածքի ինտերիեր՝ փայտե շեշտադրումներով" },
      { src: "home-16.jpg", alt: "Լոգարանի ինտերիերի մանրամասներ" },
      { src: "home-17.jpg", alt: "Լոգարանի և ցնցուղի գոտի" },
      { src: "home-18.jpg", alt: "Լոգարանի ընդհանուր տեսք" },
      { src: "home-19.jpg", alt: "Լոգարանի ցնցուղի հատված" },
      { src: "home-20.jpg", alt: "Խոհանոցի աշխատանքային մակերեսներ" },
      { src: "home-21.jpg", alt: "Բնակելի տարածքի լրացուցիչ ինտերիերային տեսք" },
    ],
  },
  booths: {
    title: "Ցուցահանդեսային տաղավար",
    category: "ՑՈՒՑԱՀԱՆԴԵՍԱՅԻՆ ՏԱՐԱԾՔ",
    images: [
      { src: "expo-01.jpg", alt: "Տաղավարի ճակատային դիտանկյուն և բրենդային գրություն" },
      { src: "expo-02.jpg", alt: "Տաղավարի ընդհանուր տարածական տեսք" },
      { src: "expo-03.jpg", alt: "Հանդիպումների հատվածի մոտիկ դիտանկյուն" },
      { src: "expo-04.jpg", alt: "Տաղավարի ցուցադրական պատի և նստատեղերի տեսք" },
      { src: "expo-05.jpg", alt: "Տաղավարի մոդելի և ներկայացման գոտի" },
      { src: "expo-06.jpg", alt: "Տաղավարի ամբողջական ընդհանուր դիտանկյուն" },
    ],
  },
};

const header = document.querySelector("#site-header");
const hero = document.querySelector(".hero");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const navigationScrim = document.querySelector(".navigation-scrim");
const galleryDialog = document.querySelector("#gallery-dialog");
const galleryImage = document.querySelector("#gallery-image");
const galleryCaption = document.querySelector("#gallery-caption");
const galleryCounter = document.querySelector("#gallery-counter");
const galleryCategory = document.querySelector("#gallery-category");
const galleryTitle = document.querySelector("#gallery-title");
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const reducedMotion = reducedMotionPreference.matches;
let activeGallery = null;
let activeImageIndex = 0;
let lastGalleryTrigger = null;

const updateHeader = () => {
  const darkHeader = hero.getBoundingClientRect().bottom > header.offsetHeight + 20;
  header.classList.toggle("on-dark", darkHeader);
  header.classList.toggle("is-scrolled", !darkHeader);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("load", updateHeader, { once: true });

const closeNavigation = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Բացել նավիգացիան");
  navigationScrim.hidden = true;
  document.body.classList.remove("navigation-open");
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Բացել նավիգացիան" : "Փակել նավիգացիան");
  navigationScrim.hidden = isOpen;
  document.body.classList.toggle("navigation-open", !isOpen);
});

navigationScrim.addEventListener("click", closeNavigation);
navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
    });
  });
});

const showGalleryImage = () => {
  const image = activeGallery.images[activeImageIndex];
  const assetFolder = activeGallery === galleryContent.homes ? "residential" : "booths";
  galleryImage.src = `./assets/${assetFolder}/${image.src}`;
  galleryImage.alt = image.alt;
  galleryCaption.textContent = image.alt;
  galleryCounter.textContent = `${String(activeImageIndex + 1).padStart(2, "0")} / ${String(activeGallery.images.length).padStart(2, "0")}`;
};

const openGallery = (galleryKey, trigger) => {
  activeGallery = galleryContent[galleryKey];
  activeImageIndex = 0;
  lastGalleryTrigger = trigger;
  galleryCategory.textContent = activeGallery.category;
  galleryTitle.textContent = activeGallery.title;
  showGalleryImage();
  galleryDialog.showModal();
  document.querySelector(".gallery-dialog__close").focus();
};

document.querySelectorAll("[data-open-gallery]").forEach((trigger) => {
  trigger.addEventListener("click", () => openGallery(trigger.dataset.openGallery, trigger));
});

document.querySelector(".gallery-control--previous").addEventListener("click", () => {
  activeImageIndex = (activeImageIndex - 1 + activeGallery.images.length) % activeGallery.images.length;
  showGalleryImage();
});

document.querySelector(".gallery-control--next").addEventListener("click", () => {
  activeImageIndex = (activeImageIndex + 1) % activeGallery.images.length;
  showGalleryImage();
});

document.querySelector(".gallery-dialog__close").addEventListener("click", () => galleryDialog.close());
galleryDialog.addEventListener("close", () => lastGalleryTrigger?.focus());

document.addEventListener("keydown", (event) => {
  if (!galleryDialog.open) return;
  if (event.key === "ArrowLeft") {
    activeImageIndex = (activeImageIndex - 1 + activeGallery.images.length) % activeGallery.images.length;
    showGalleryImage();
  }
  if (event.key === "ArrowRight") {
    activeImageIndex = (activeImageIndex + 1) % activeGallery.images.length;
    showGalleryImage();
  }
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = {
  name: { input: form.elements.name, error: document.querySelector("#name-error") },
  email: { input: form.elements.email, error: document.querySelector("#email-error") },
  phone: { input: form.elements.phone, error: document.querySelector("#phone-error") },
  message: { input: form.elements.message, error: document.querySelector("#message-error") },
};

const setFieldError = (field, message) => {
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
};

Object.values(fields).forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    if (error.textContent) setFieldError({ input, error }, "");
    formStatus.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const values = {
    name: fields.name.input.value.trim(),
    email: fields.email.input.value.trim(),
    phone: fields.phone.input.value.trim(),
    message: fields.message.input.value.trim(),
  };
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
  const phoneIsValid = !values.phone || /^[+\d\s()-]{8,18}$/.test(values.phone);

  setFieldError(fields.name, values.name ? "" : "Խնդրում ենք նշել ձեր անունը։");
  setFieldError(fields.email, !values.email ? "Խնդրում ենք նշել էլեկտրոնային հասցեն։" : emailIsValid ? "" : "Խնդրում ենք ստուգել էլեկտրոնային հասցեի ձևաչափը։");
  setFieldError(fields.phone, phoneIsValid ? "" : "Խնդրում ենք ստուգել հեռախոսահամարի ձևաչափը։");
  setFieldError(fields.message, values.message ? "" : "Խնդրում ենք գրել հաղորդագրությունը։");

  const firstInvalid = Object.values(fields).find(({ input }) => input.getAttribute("aria-invalid") === "true");
  if (firstInvalid) {
    formStatus.textContent = "Կան լրացման ենթակա կամ ստուգման կարիք ունեցող դաշտեր։";
    firstInvalid.input.focus();
    return;
  }

  const subject = encodeURIComponent(`Կայքի հարցում՝ ${values.name}`);
  const body = encodeURIComponent(
    `Անուն՝ ${values.name}\nԷլ․ փոստ՝ ${values.email}\nՀեռախոս՝ ${values.phone || "նշված չէ"}\n\n${values.message}`,
  );
  window.location.href = `mailto:axsisstudio@mail.ru?subject=${subject}&body=${body}`;
  formStatus.textContent = "Նամակը պատրաստ է․ ուղարկումն ավարտելու համար հաստատեք այն ձեր փոստային հավելվածում։";
});

const cursorMedia = window.matchMedia("(pointer: fine) and (hover: hover) and (min-width: 861px)");
const cursor = document.querySelector(".custom-cursor");
const updateCursorFallback = () => {
  if (!cursorMedia.matches || reducedMotionPreference.matches) {
    document.body.classList.remove("has-custom-cursor");
  }
};
cursorMedia.addEventListener("change", updateCursorFallback);
reducedMotionPreference.addEventListener("change", updateCursorFallback);
if (cursorMedia.matches && !reducedMotion) {
  document.body.classList.add("has-custom-cursor");
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let cursorX = pointerX;
  let cursorY = pointerY;
  let cursorFrame = 0;

  const renderCursor = () => {
    cursorX += (pointerX - cursorX) * 0.24;
    cursorY += (pointerY - cursorY) * 0.24;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
    if (Math.abs(pointerX - cursorX) > 0.2 || Math.abs(pointerY - cursorY) > 0.2) {
      cursorFrame = window.requestAnimationFrame(renderCursor);
    } else {
      cursorFrame = 0;
    }
  };

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!cursorFrame) {
      cursorFrame = window.requestAnimationFrame(renderCursor);
    }
  }, { passive: true });

  document.querySelectorAll("a, button, input, textarea").forEach((element) => {
    element.addEventListener("pointerenter", () => cursor.classList.add("is-over-control"));
    element.addEventListener("pointerleave", () => cursor.classList.remove("is-over-control"));
  });
}

if (!reducedMotion) {
  gsap.utils.toArray("[data-reveal]").forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.72,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          toggleActions: "play reverse play reverse",
        },
      },
    );
  });

  gsap.to(".hero__image-wrap", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
    },
  });
}
