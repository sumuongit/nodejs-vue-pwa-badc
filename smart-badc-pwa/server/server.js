const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5003;
const gmailUser = process.env.GMAIL_USER;
const gmailPass = process.env.GMAIL_PASS;
const corsOptions = {
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Access-Control-Allow-Credentials",
    ],
};

app.use(cors(corsOptions));

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
    service: 'gmail', // e.g., 'gmail'
    auth: {
        user: 'your-email@gmail.com', // your email
        pass: 'your-email-password',  // your email password or app-specific password
    },
});

// Route to send email
app.post('/send-email', (req, res) => {
    // Instantiate the SMTP server
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: gmailUser,
            pass: gmailPass
        },
        tls: {
            // do not fail on invalid certs
            rejectUnauthorized: false
        }
    })

    // Specify what the email will look like    
    const mailOptions = {
        from: 'query@anwargroup.net',
        to: 'query@anwargroup.net',
        subject: `${req.body.category} from: ${req.body.name} - ${req.body.mobile}`,
        text: req.body.comment
    }

    // Attempt to send the email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            res.send('error');
        } else {
            res.send('success');
        }
    })
})

// app.post('/send-email', (req, res) => {
//   const { name, email, message } = req.body;

//   const mailOptions = {
//     from: 'your-email@gmail.com',
//     to: 'recipient-email@gmail.com',
//     subject: 'Contact Form Submission',
//     text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
//   };

//   transporter.sendMail(mailOptions, (error, info) => {
//     if (error) {
//       console.error(error);
//       res.status(500).send('Error sending email');
//     } else {
//       console.log('Email sent: ' + info.response);
//       res.status(200).send('Email sent successfully');
//     }
//   });
// });

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
