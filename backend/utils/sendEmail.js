// import nodemailer from 'nodemailer';

// console.log('SMTP env check:', {
//   host: process.env.SMTP_HOST,
//   user: process.env.SMTP_USER,
//   hasPass: !!process.env.SMTP_PASS,
//   passLength: process.env.SMTP_PASS?.length,
//   receiver: process.env.CONTACT_RECEIVER_EMAIL,
// });

// let transporter;

// function getTransporter() {
//   if (!transporter) {
//     transporter = nodemailer.createTransport({
//       host: process.env.SMTP_HOST,
//       port: Number(process.env.SMTP_PORT) || 587,
//       secure: Number(process.env.SMTP_PORT) === 465,
//       auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PasS },
//     });
//   }
//   return transporter;
// }

// /**
//  * sendEmail, thin wrapper around Nodemailer. Silently logs on failure so a broken SMTP config never breass the API response
//  * the user is waiting on
//  */
// export default async function sendEmail({ to, subject, html, text }) {
//   console.log('sendEmail() called — runtime check:', {
//     userSet: !!process.env.SMTP_USER,
//     passSet: !!process.env.SMTP_PASS,
//     userValue: process.env.SMTP_USER,
//   });
//   if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
//     console.warn('SMTP not configured — skipping email send. Set SMTP_* in .env to enable.');
//     return { skipped: true };
//   }
//   try {
//   const info = await getTransporter().sendMail({
//     from: `"Anurag's Portfolio" <${process.env.SMTP_USER}>`,
//     to,
//     subject,
//     html,
//     text,
//   });
//   console.log('Email sent successfully:', info.messageId);
//   return { sent: true, id: info.messageId };
// } catch (err) {
  
//     console.error('Email send failed:', err.message);
//     return { sent: false, error: err.message };
//   }
// }


// to Resend email message 

export default async function sendEmail({ to, subject, html, text }) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not configured — skipping email send.');
    return { skipped: true };
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Anurag Portfolio <onboarding@resend.dev>',
        to,
        subject,
        html,
        text,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error('Email send failed:', data);
      return { sent: false, error: data };
    }
    console.log('Email sent successfully via Resend:', data.id);
    return { sent: true, id: data.id };
  } catch (err) {
    console.error('Email send failed:', err.message);
    return { sent: false, error: err.message };
  }
}