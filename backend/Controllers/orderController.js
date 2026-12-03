const Order = require("../models/Order");

const createOrder = async (req, res, next) => {
  try {
    const {
      customerName,
      phone,
      email,
      deliveryAddress,
      items,
      totalAmount,
      specialInstructions
    } = req.body;

    if (
      !customerName ||
      !phone ||
      !deliveryAddress ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required order information."
      });
    }

    const validItems = items.every(
      (item) =>
        item.productName &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Number.isFinite(item.price) &&
        item.price >= 0
    );

    if (!validItems) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid products, quantities and prices."
      });
    }

    const calculatedTotal = items.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );

    const order = await Order.create({
      customerName,
      phone,
      email,
      deliveryAddress,
      items,
      totalAmount: calculatedTotal,
      specialInstructions
    });

    return res.status(201).json({
      success: true,
      message: "Your order has been placed successfully!",
      order
    });

  } catch (error) {
    next(error);
  }
};

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    next(error);
  }
};


const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    return res.status(200).json({
      success: true,
      order
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById
};