const body = document.body;
const nav = document.querySelector("[data-site-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelectorAll("[data-site-nav] a");
const statusMessage = document.querySelector("[data-status-message]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    body.classList.toggle("nav-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      body.classList.remove("nav-open");
    });
  });
}

const currentPath = window.location.pathname.split("/").pop() || "index.html";
navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPath) {
    link.setAttribute("aria-current", "page");
  }
});

const yearTargets = document.querySelectorAll("[data-year]");
yearTargets.forEach((target) => {
  target.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector("[data-contact-form]");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    if (!contactForm.checkValidity()) {
      return;
    }

    event.preventDefault();
    const formData = new FormData(contactForm);
    const to = contactForm.dataset.mailto || "info@atomicarcwelding.co.za";
    const name = formData.get("name") || "Website visitor";
    const service = formData.get("service") || "Welding enquiry";
    const phone = formData.get("phone") || "Not provided";
    const email = formData.get("email") || "Not provided";
    const location = formData.get("location") || "Not provided";
    const message = formData.get("message") || "No message provided";
    const subject = `Atomic Arc enquiry: ${service}`;
    const bodyText = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Location: ${location}`,
      `Service: ${service}`,
      "",
      String(message)
    ].join("\n");

    if (statusMessage) {
      statusMessage.textContent = "Opening your email app with the enquiry ready to send.";
    }

    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  });
}
