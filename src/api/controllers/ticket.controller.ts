import { Request, Response } from "express";
import { sendTicketEmail } from "../../services/email.service";

// Hardcoded mock data as requested
const MOCK_EVENT_DETAILS = {
  title: "Gala Night Extravaganza",
  date: "October 15, 2026",
  time: "8:00 PM",
  location: "Grand Ballroom, Colombo",
};

export const purchaseTicket = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ success: false, message: "Email is required to send the ticket." });
      return;
    }

    // Generate a mock ticket ID
    const ticketId = `TKT-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    // Dispatch the email
    const emailSent = await sendTicketEmail(email, ticketId, MOCK_EVENT_DETAILS);

    res.status(200).json({
      success: true,
      message: "Ticket purchased successfully!",
      ticketId,
      emailSent: emailSent ? "Sent to inbox" : "Failed to send (check .env credentials)",
      event: MOCK_EVENT_DETAILS,
      purchaseTime: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in purchaseTicket:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
};
