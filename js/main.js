/* =========================================================
   Si-Go Lanka — site scripts
   ========================================================= */

// Your WhatsApp number in international format, digits only (no +, no spaces).
// Tip: replace "94707981050" in ALL files at once with your editor's
// "Find and Replace in Files" so every link on the site is updated.
const WHATSAPP_NUMBER = "94707981050";

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav-links a").forEach((link) =>
      link.addEventListener("click", () => {
        body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Highlight the current page in the menu ---------- */
  const here = location.pathname.split("/").pop().replace(".html", "") || "index";
  document.querySelectorAll(".nav-links a[data-page]").forEach((a) => {
    if (a.dataset.page === here) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------- Header shadow on scroll ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Reveal-on-scroll animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Booking form -> WhatsApp ---------- */
  const form = document.getElementById("booking-form");
  if (form) {
    const dateInput = form.querySelector("#date");
    if (dateInput) {
      const t = new Date();
      dateInput.min = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().split("T")[0];
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Simple validation of required fields
      let firstInvalid = null;
      form.querySelectorAll("[required]").forEach((input) => {
        const field = input.closest(".field");
        const ok = input.value.trim() !== "";
        field.classList.toggle("invalid", !ok);
        if (!ok && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const v = (id) => (form.querySelector("#" + id)?.value || "").trim();
      let dateText = v("date");
      if (dateText) {
        const d = new Date(dateText + "T00:00:00");
        dateText = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
      }

      const lines = [
        "Hello Si-Go Lanka! I would like to book a ride.",
        "",
        "*Name:* " + v("name"),
        "*Pickup:* " + v("pickup"),
        "*Drop-off:* " + v("dropoff"),
        "*Date:* " + dateText,
        "*Time:* " + v("time"),
        "*Passengers:* " + v("passengers"),
        "*Luggage:* " + (v("luggage") || "Not specified"),
      ];
      if (v("message")) lines.push("*Message:* " + v("message"));

      const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });

    // Clear the red outline as soon as the user fixes a field
    form.addEventListener("input", (e) => {
      const field = e.target.closest(".field");
      if (field && e.target.value.trim() !== "") field.classList.remove("invalid");
    });
  }
});
