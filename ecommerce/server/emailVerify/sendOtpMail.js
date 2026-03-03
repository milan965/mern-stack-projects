import nodemailer from 'nodemailer'

import 'dotenv/config'

export const sendOtpMail = (otp,email) => {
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
        subject: 'Password reset otp',
        html : `<p>Your otp for password reset is : <b>${otp}</b></p>`
    };

    transporter.sendMail(mailOptions, function(error, info){
        if (error) {
            console.log(error);
        } else {
            console.log('Otp sent: ' + info.response);
        }
    });
}