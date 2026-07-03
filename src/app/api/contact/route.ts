import { NextRequest, NextResponse } from "next/server";
import nodemailer, { TransportOptions } from "nodemailer";

export async function POST(req: NextRequest) {
  const { from_name, from_email, message } = await req.json();

  if (!from_name || !from_email || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    family: 4,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  } as TransportOptions);

  const mailOptions = {
    from: `"Shanthi Sena Contact" <${process.env.GMAIL_USER}>`,
    to: "rasika@sarvodaya.org",
    replyTo: from_email,
    subject: `New Message from ${from_name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #7A1F2B; padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: white; margin: 0;">New Contact Form Message</h2>
          <p style="color: #F2A35C; margin: 5px 0 0;">Shanthi Sena Sansadaya</p>
        </div>
        <div style="background: #FBF6EE; padding: 25px; border-radius: 0 0 8px 8px; border: 1px solid #e5e0d8;">
          <p><strong>Name:</strong> ${from_name}</p>
          <p><strong>Email:</strong> <a href="mailto:${from_email}">${from_email}</a></p>
          <hr style="border: 1px solid #e5e0d8; margin: 15px 0;" />
          <p><strong>Message:</strong></p>
          <p style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #E8842C;">
            ${message.replace(/\n/g, "<br>")}
          </p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
