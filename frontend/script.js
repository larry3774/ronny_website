// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

//menu.html
document.addEventListener("DOMContentLoaded", () => {

  const orderForm = document.getElementById("order-form");
  const orderStatus = document.getElementById("orderStatus");
  const orderDate = document.getElementById("orderDate");

  if (!orderForm) return;

  // Prevent customers from selecting a past delivery date
  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  orderDate.min = localToday;

  orderForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Check that all required fields are completed
    if (!orderForm.checkValidity()) {
      orderForm.reportValidity();
      return;
    }

    // Collect customer information
    const name = document.getElementById("orderName").value.trim();
    const phone = document.getElementById("orderPhone").value.trim();
    const email = document.getElementById("orderEmail").value.trim();
    const product = document.getElementById("orderProduct").value;
    const quantity = document.getElementById("orderQuantity").value;
    const size = document.getElementById("orderSize").value.trim();
    const address = document.getElementById("orderAddress").value.trim();
    const date = document.getElementById("orderDate").value;
    const requests = document.getElementById("orderRequests").value.trim();

    // Format the order message
    const message = `
NEW ORDER - RONNY'S CAKE AND PASTRIES

CUSTOMER DETAILS
Full Name: ${name}
Phone Number: ${phone}
Email: ${email || "Not provided"}

ORDER DETAILS
Product: ${product}
Quantity: ${quantity}
Size / Flavour: ${size || "Not specified"}

DELIVERY DETAILS
Delivery Address: ${address}
Preferred Delivery Date: ${date}

SPECIAL REQUESTS
${requests || "None"}

Thank you for choosing Ronny's Cake and Pastries!
    `.trim();

    // Ronny's WhatsApp number
    const whatsappNumber = "2348109866480";

    // Create WhatsApp link
    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Update status
    orderStatus.textContent = "Opening WhatsApp with your order details...";

    // Open WhatsApp
    window.location.href = whatsappURL;

  });

});

//contact.html
const contactForm = document.getElementById("contact-form");
const myP = document.getElementById("myP");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();

  if (!name || !email || !message) {
    myP.textContent = "Please fill in all required fields.";
    return;
  }

  const whatsappNumber = "2348109866480";

  const recipient = "ronkealadejare011@gmail.com";

  const whatsappMessage = encodeURIComponent(
    `Hello Ronny, you have received a new message from your website.\n\nCustomer Name: ${name}\nCustomer Email: ${email}\n\nMessage: ${message}`
  );

  const whatsappLink =
    `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const subject = encodeURIComponent("New Customer Message - Ronny's Website");

  const emailBody = encodeURIComponent(
    `Hello Ronny,\n\nYou have received a new message from your website.\n\nCustomer Name: ${name}\nCustomer Email: ${email}\n\nMessage:\n${message}`
  );

  const emailLink =
    `mailto:${recipient}?subject=${subject}&body=${emailBody}`;

  myP.innerHTML = `
    <a href="${whatsappLink}" target="_blank" rel="noopener">
      Send via WhatsApp
    </a>
    <br><br>
    <a href="${emailLink}">
      Send via Email
    </a>
  `;

});