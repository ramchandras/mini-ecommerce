
require("dotenv").config();

const { sendEmail } = require("./services/email.service");

const testEmail = async () => {
  const result = await sendEmail({
    to: process.env.EMAIL_USER,
    subject: "Mini Ecommerce SMTP Test",
    html: "<h2>Success!</h2><p>Your Gmail SMTP integration is working.</p>"
  });

  console.log(result);
};

testEmail();
