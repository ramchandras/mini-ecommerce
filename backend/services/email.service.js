
const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const info = await transporter.sendMail({
      from: `"Mini Ecommerce" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });

    console.log("Email sent:", info.messageId);

    return {
      success: true,
      messageId: info.messageId
    };
  } catch (error) {
    console.error("Email sending failed:", error.message);

    return {
      success: false,
      error: error.message
    };
  }
};

const sendWelcomeEmail = (user) => {
  return sendEmail({
    to: user.email,
    subject: "Welcome to Mini Ecommerce!",
    html: `
      <h2>Welcome, ${user.name}!</h2>
      <p>Your account has been created successfully.</p>
      <p>Thank you for joining Mini Ecommerce.</p>
    `
  });
};

const sendOrderConfirmationEmail = (order, user) => {
  return sendEmail({
    to: user.email,
    subject: "Your order has been placed!",
    html: `
      <h2>Thank you for your order, ${user.name}!</h2>
      <p>Order ID: ${order._id}</p>
      <p>Total Amount: ₹${order.totalAmount}</p>
      <p>Payment Method: ${order.paymentMethod}</p>
      <p>Order Status: ${order.status}</p>
    `
  });
};

const sendOrderStatusEmail = (order, user) => {
  return sendEmail({
    to: user.email,
    subject: "Your order status has been updated",
    html: `
      <h2>Hello ${user.name},</h2>
      <p>Your order ${order._id} status is now:</p>
      <h3>${order.status.toUpperCase()}</h3>
      <p>Thank you for shopping with us!</p>
    `
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusEmail
};
