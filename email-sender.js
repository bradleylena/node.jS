const nodemailer = require("nodemailer");

// Use your email credentials (don’t commit them to GitHub!)
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "testmailbrad@gmail.com",
    pass: "brads password is best",
  },
});

let mailOptions = {
  from: "your-email@gmail.com",
  to: "receiver-email@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent using Node.js!",
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    return console.log("Error:", err);
  }
  console.log("Email sent:", info.response);
});
