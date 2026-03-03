import nodemailer from 'nodemailer'

import 'dotenv/config'

export const verifyEmail = (token,email) => {
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS
        }
    });

    let mailOptions = {
        from: process.env.MAIL_USER,
        to: email,
        subject: 'Email Verification',
        text: `Hi There you have recently visited our website and entered your email. please follow the given link to verify your email http://localhost:5173/verify/${token}`
    };

    transporter.sendMail(mailOptions, function(error, info){
        if (error) {
            console.log(error);
        } else {
            console.log('Email sent: ' + info.response);
        }
    });
}

