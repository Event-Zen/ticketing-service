import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Standard SMTP Transporter (e.g., for Gmail or any free provider)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendTicketEmail = async (to: string, ticketId: string, eventDetails: any) => {
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #2563eb;">Your Event Ticket is Confirmed! 🎉</h2>
      <p>Here are your ticket details for <strong>${eventDetails.title}</strong>:</p>
      
      <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Ticket ID:</strong> ${ticketId}</p>
        <p><strong>Event:</strong> ${eventDetails.title}</p>
        <p><strong>Date & Time:</strong> ${eventDetails.date} at ${eventDetails.time}</p>
        <p><strong>Location:</strong> ${eventDetails.location}</p>
        <p><strong>Purchase Time:</strong> ${new Date().toLocaleString()}</p>
      </div>
      
      <p>Please present this Ticket ID at the entrance.</p>
      <p>Enjoy the event!</p>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: `"EventZen Ticketing" <${process.env.EMAIL_USER || "no-reply@eventzen.com"}>`,
      to,
      subject: `Your Ticket: ${eventDetails.title}`,
      html: htmlContent,
    });
    console.log("Email sent successfully: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending ticket email:", error);
    // Suppress error so local development doesn't crash if EMAIL_PASS isn't set yet
    return false;
  }
};
