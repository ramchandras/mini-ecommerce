
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

const {
  sendOrderConfirmationEmail,
  sendOrderStatusEmail
} = require("../services/email.service");

// CUSTOMER: Place an order
const createOrder = async (req, res) => {
  const { shippingAddress, paymentMethod = "COD" } = req.body;

  const requiredFields = [
    "fullName",
    "phone",
    "address",
    "city",
    "state",
    "postalCode"
  ];

  if (
    !shippingAddress ||
    requiredFields.some(
      (field) =>
        !shippingAddress[field] ||
        !String(shippingAddress[field]).trim()
    )
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide all shipping address fields."
    });
  }

  if (paymentMethod !== "COD") {
    return res.status(400).json({
      success: false,
      message: "Only Cash on Delivery is currently supported."
    });
  }

  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product")
      .session(session);

    if (!cart || cart.items.length === 0) {
      await session.abortTransaction();

      return res.status(400).json({
        success: false,
        message: "Your cart is empty."
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of cart.items) {
      const product = item.product;

      if (!product || !product.isActive) {
        throw new Error("A product in your cart is unavailable.");
      }

      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: product._id,
          isActive: true,
          stock: { $gte: item.quantity }
        },
        {
          $inc: { stock: -item.quantity }
        },
        {
          new: true,
          session
        }
      );

      if (!updatedProduct) {
        throw new Error(
          `Insufficient stock for ${product.name}. Please update your cart.`
        );
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      });
    }

    const [order] = await Order.create(
      [
        {
          user: req.user._id,
          items: orderItems,
          totalAmount,
          shippingAddress: {
            fullName: shippingAddress.fullName.trim(),
            phone: shippingAddress.phone.trim(),
            address: shippingAddress.address.trim(),
            city: shippingAddress.city.trim(),
            state: shippingAddress.state.trim(),
            postalCode: shippingAddress.postalCode.trim()
          },
          paymentMethod: "COD",
          status: "pending"
        }
      ],
      { session }
    );

    cart.items = [];
    await cart.save({ session });

    await session.commitTransaction();

    const populatedOrder = await Order.findById(order._id)
      .populate("items.product", "name price image")
      .populate("user", "name email");

    // Send order confirmation email after successful checkout.
    const emailResult = await sendOrderConfirmationEmail(
      populatedOrder,
      populatedOrder.user
    );

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      emailSent: emailResult.success,
      order: populatedOrder
    });

  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }

    console.error("Create order error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to place order."
    });
  } finally {
    await session.endSession();
  }
};

// CUSTOMER: Get logged-in user's order history
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error("Get my orders error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch your orders."
    });
  }
};

// ADMIN: Get all orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error("Get all orders error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch orders."
    });
  }
};

// ADMIN: Update order status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "pending",
      "confirmed",
      "shipped",
      "delivered",
      "cancelled"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status."
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found."
      });
    }

    // Avoid sending duplicate emails for unchanged status.
    if (order.status === status) {
      return res.status(200).json({
        success: true,
        message: "Order already has this status.",
        order
      });
    }

    order.status = status;
    await order.save();

    const updatedOrder = await Order.findById(order._id)
      .populate("user", "name email")
      .populate("items.product", "name price image");

    // Notify customer about status change.
    const emailResult = await sendOrderStatusEmail(
      updatedOrder,
      updatedOrder.user
    );

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      emailSent: emailResult.success,
      order: updatedOrder
    });

  } catch (error) {
    console.error("Update order status error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update order status."
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus
};
