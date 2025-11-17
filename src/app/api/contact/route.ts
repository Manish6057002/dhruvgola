import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { first_name, last_name, email, phone, message } = body;

    // Validate required fields
    if (!first_name || !last_name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Check if environment variables are set
    console.log("Checking environment variables...");
    console.log("GMAIL_USER exists:", !!process.env.GMAIL_USER);
    console.log("GMAIL_APP_PASSWORD exists:", !!process.env.GMAIL_APP_PASSWORD);

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error(
        "Missing email configuration. Please set GMAIL_USER and GMAIL_APP_PASSWORD in .env.local"
      );
      console.error("GMAIL_USER:", process.env.GMAIL_USER || "NOT SET");
      console.error(
        "GMAIL_APP_PASSWORD:",
        process.env.GMAIL_APP_PASSWORD ? "SET (hidden)" : "NOT SET"
      );
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Please contact the administrator.",
        },
        { status: 500 }
      );
    }

    // Create transporter using Gmail SMTP
    // Remove any spaces from app password (Gmail app passwords can have spaces but nodemailer needs them removed)
    const appPassword = process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, "");

    console.log("Creating SMTP transporter...");
    console.log("Email:", process.env.GMAIL_USER);
    console.log("App password length:", appPassword.length);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.GMAIL_USER,
        pass: appPassword, // App password (spaces removed)
      },
      tls: {
        rejectUnauthorized: false, // Accept self-signed certificates
      },
      debug: true, // Enable debug output
      logger: true, // Enable logging
    });

    // Escape HTML to prevent XSS
    const escapeHtml = (text: string) => {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    // Email content
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER, // Send to yourself
      replyTo: email,
      subject: `New Contact Form Submission from ${first_name} ${last_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #f97316; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 5px; margin-top: 20px;">
            <p><strong>Name:</strong> ${escapeHtml(first_name)} ${escapeHtml(
        last_name
      )}</p>
            <p><strong>Email:</strong> <a href="mailto:${escapeHtml(
              email
            )}">${escapeHtml(email)}</a></p>
            <p><strong>Phone:</strong> <a href="tel:${escapeHtml(
              phone
            )}">${escapeHtml(phone)}</a></p>
            <p><strong>Message:</strong></p>
            <p style="background-color: white; padding: 15px; border-left: 4px solid #f97316; margin-top: 10px; white-space: pre-wrap;">
              ${escapeHtml(message).replace(/\n/g, "<br>")}
            </p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            This email was sent from your portfolio contact form.
          </p>
        </div>
      `,
      text: `
New Contact Form Submission

Name: ${first_name} ${last_name}
Email: ${email}
Phone: ${phone}

Message:
${message}
      `,
    };

    // Verify connection before sending (optional - won't block if it fails)
    try {
      await transporter.verify();
      console.log("SMTP server is ready to send emails");
    } catch (verifyError) {
      console.warn(
        "SMTP verification failed, but will attempt to send:",
        verifyError
      );
      // Continue anyway - sometimes verify fails but sending works
    }

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully! Message ID:", info.messageId);

    return NextResponse.json(
      { message: "Email sent successfully! I'll get back to you soon." },
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error: any) {
    console.error("Error sending email:", error);
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    console.error("Error response:", error.response);

    // Provide more specific error messages
    let errorMessage = "Failed to send email. Please try again later.";

    if (error.code === "EAUTH") {
      errorMessage =
        "Authentication failed. Please check your Gmail app password. Make sure you're using an App Password (not your regular password) and that 2-Step Verification is enabled.";
    } else if (error.code === "ECONNECTION" || error.code === "ETIMEDOUT") {
      errorMessage = "Connection error. Please check your internet connection.";
    } else if (error.code === "EENVELOPE") {
      errorMessage = "Invalid email address. Please check the recipient email.";
    } else if (error.response) {
      errorMessage = `Email service error: ${error.response}`;
    } else if (error.message) {
      errorMessage = `Error: ${error.message}`;
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
