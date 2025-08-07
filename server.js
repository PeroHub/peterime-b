const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
//fixing cors issue for all origins
app.use(cors());
app.use(express.json())

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    tls: {
        rejectUnauthorized: false
    }
})

app.post('/send-email', (req, res) => {
    const { name, email, project, budget, message} = req.body;
    const mailOptions = {
    from: process.env.EMAIL_USER,
    to: 'peterime49@gmail.com',
    subject: `New message from ${name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Project Type:</strong> ${project}</p>
      <p><strong>Budget Range:</strong> ${budget}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `,
  };

  transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
         console.error('Error sending email:', error);
        return res.status(500).json({ status: 'error', message: 'Failed to send email' });
      }
       res.status(200).json({ status: 'success', message: 'Email sent successfully!' });
  })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});