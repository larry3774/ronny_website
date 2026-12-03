const BUSINESS_WHATSAPP = "2348109866480"; // international format, digits only; e.g. 2348012345678
const BUSINESS_EMAIL = "ronkealadejare011.com";
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const orderForm = document.getElementById("order-form");
if (orderForm) {
  const deliveryDate = document.getElementById("orderDate");
  if (deliveryDate) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().split("T")[0];
    deliveryDate.min = localToday;
  }

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    if (BUSINESS_WHATSAPP === "2348000000000") {
      alert("Please update BUSINESS_WHATSAPP in script.js with Ronny's real WhatsApp number before using the order form.");
      return;
    }

    const data = new FormData(orderForm);
    const message = [
      "Hello Ronny's Cakes and Pastries, I would like to place an order.",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Product: ${data.get("product")}`,
      `Quantity: ${data.get("quantity")}`,
      `Size/flavour: ${data.get("size") || "Not specified"}`,
      `Delivery address: ${data.get("address")}`,
      `Preferred delivery date: ${data.get("date")}`,
      `Special requests: ${data.get("requests") || "None"}`
    ].join("\n");

    window.open(`https://wa.me/${2348109866480}?text=${encodeURIComponent("Hello, This is Ronny, what would you like me to do for you")}`, "_blank", "noopener");
  });
}

// Contact form: opens the visitor's email app; no backend is needed for this basic version.
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (BUSINESS_EMAIL === "yourbusiness@example.com") {
      alert("Please update BUSINESS_EMAIL in script.js with Ronny's real business email before using the contact form.");
      return;
    }

    const data = new FormData(contactForm);
    const subject = `Website enquiry from ${data.get("name")}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\nMessage:\n${data.get("message")}`;
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// Contact details links (set the real details above first).
const phoneLink = document.getElementById("phoneLink");
if (phoneLink && BUSINESS_WHATSAPP !== "2348000000000") {
  phoneLink.href = `https://wa.me/${BUSINESS_WHATSAPP}`;
  phoneLink.textContent = `+${BUSINESS_WHATSAPP}`;
}
const emailLink = document.getElementById("emailLink");
if (emailLink && BUSINESS_EMAIL !== "yourbusiness@example.com") {
  emailLink.href = `mailto:${BUSINESS_EMAIL}`;
  emailLink.textContent = BUSINESS_EMAIL;
}
