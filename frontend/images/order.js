
const orderForm = document.getElementById("orderForm");
const orderResponse = document.getElementById("orderResponse");

orderForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(orderForm);

  const orderData = {
    customerName: formData.get("customerName").trim(),
    phone: formData.get("phone").trim(),
    email: formData.get("email").trim(),
    cakeType: formData.get("cakeType"),
    quantity: Number(formData.get("quantity")),
    deliveryAddress: formData.get("deliveryAddress").trim(),
    deliveryDate: formData.get("deliveryDate"),
    notes: formData.get("notes").trim()
  };

  orderResponse.textContent = "Submitting your order...";

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to place order.");
    }

    orderResponse.textContent =
      `${result.message} Order number: ${result.order.orderId}. ` +
      `Total: ₦${result.order.totalPrice.toLocaleString("en-NG")}.`;

    orderForm.reset();
  } catch (error) {
    orderResponse.textContent =
      error.message || "Could not connect to the server.";
  }
});
