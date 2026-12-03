require("dotenv").config({
  path:require("path").join(__dirname, ".env")
});

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: [
  "http://127.0.0.1:5500",
  "http://localhost:5500",
  "http://localhost:5173"
]
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "..")));

const orderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    service: {
      type: String,
      required: true,
      enum: [
        "Custom Cake",
        "Chocolate Cake",
        "Cupcakes",
        "Pastries/ Small chops",
        "Yoghurt",
        "Parfait",
        "Tigernut drink"
      ]
    },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, default: "new" }
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Ronny's Cakes & Pastries backend is running",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected"
  });
});

// Create Order
app.post("/api/orders", async (req, res) => {
  try {
    const { name, phone, service, message } = req.body;

    if (
      ![name, phone, service, message].every(
        (v) => typeof v === "string" && v.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all order fields."
      });
    }

    const order = await Order.create({
      name: name.trim(),
      phone: phone.trim(),
      service,
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: "Your order request has been saved.",
      orderId: order._id
    });
  } catch (error) {
    console.error("Order error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not save your order."
    });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100);

    res.json({ success: true, orders });
  } catch (error) {
    console.error("Retrieval error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not retrieve orders."
    });
  }
});

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error("Missing MONGO_URI. Check your backend .env file.");
    process.exit(1);
  }

  try {
    console.log("MongoDB URI:", process.env.MONGO_URI);

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Backend running at http://localhost:${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}

startServer();