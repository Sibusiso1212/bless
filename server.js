const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors'); // Required for cross-origin requests

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(cors()); // Enable CORS for all routes
app.use(express.static(__dirname)); // Serve static files (index.html, style.css, script.js)

// Configure Nodemailer (replace with your actual email service details)
const transporter = nodemailer.createTransport({
    service: 'gmail', // e.g., 'gmail', 'outlook', 'SendGrid'
    auth: {
        user: 'your_email@gmail.com', // Your email address
        pass: 'your_email_password'   // Your email password or app-specific password
    }
});

// Endpoint for tracking product clicks
app.post('/track-click', async (req, res) => {
    const { productId, productName } = req.body;
    const ownerEmail = 'owner@example.com'; // Replace with the actual owner's email

    const mailOptions = {
        from: 'your_email@gmail.com',
        to: ownerEmail,
        subject: `Product Clicked: ${productName} (ID: ${productId})`,
        text: `A product has been clicked on your Bless website.\n\nProduct Name: ${productName}\nProduct ID: ${productId}\nTime: ${new Date().toLocaleString()}`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email notification sent for click: ${productName}`);
        res.status(200).send('Click notification sent.');
    } catch (error) {
        console.error('Error sending click notification email:', error);
        res.status(500).send('Failed to send click notification.');
    }
});

// Endpoint for tracking product purchases (simulated)
app.post('/track-purchase', async (req, res) => {
    const { productId, productName } = req.body;
    const ownerEmail = 'owner@example.com'; // Replace with the actual owner's email

    const mailOptions = {
        from: 'your_email@gmail.com',
        to: ownerEmail,
        subject: `Product Purchased: ${productName} (ID: ${productId})`,
        text: `A product has been purchased on your Bless website.\n\nProduct Name: ${productName}\nProduct ID: ${productId}\nTime: ${new Date().toLocaleString()}\n\nThis is a simulated purchase notification.`
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email notification sent for purchase: ${productName}`);
        res.status(200).send('Purchase notification sent.');
    } catch (error) {
        console.error('Error sending purchase notification email:', error);
        res.status(500).send('Failed to send purchase notification.');
    }
});

// Start the server
app.listen(port, () => {
    console.log(`Bless server running at http://localhost:${port}`);
});
