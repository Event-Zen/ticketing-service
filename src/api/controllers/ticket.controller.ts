import { Request, Response } from "express";
import { sendTicketEmail } from "../../services/email.service";

// Fallback event details when the event service is unreachable
const FALLBACK_EVENT_DETAILS = {
  title: "Your Event",
  date: "Check the event page for details",
  time: "Check the event page for details",
  location: "Check the event page for details",
};

export const purchaseTicket = async (req: Request, res: Response) => {
  try {
    const { email, eventId } = req.body;

    if (!email) {
      res.status(400).json({ success: false, message: "Email is required to send the ticket." });
      return;
    }

    // Fetch real event details from the event service
    let eventDetails = { ...FALLBACK_EVENT_DETAILS };

    if (eventId) {
      try {
        const eventServiceUrl = process.env.EVENT_SERVICE_URL || "http://localhost:5002";
        const eventRes = await fetch(`${eventServiceUrl}/api/events/${eventId}`);
        if (eventRes.ok) {
          const eventData = await eventRes.json();
          const ev = eventData.data || eventData;

          // Parse description for location info (format: "desc | Capacity: X | Type: Y | Price: Z")
          let location = "See event page for details";
          if (ev.location) {
            location = ev.location;
          }

          eventDetails = {
            title: ev.title || "Event",
            date: ev.startDateTime
              ? new Date(ev.startDateTime).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "TBD",
            time: ev.startDateTime
              ? new Date(ev.startDateTime).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "TBD",
            location,
          };
          console.log("Fetched real event details for email:", eventDetails.title);
        }
      } catch (fetchErr) {
        console.error("Could not fetch event details from event-service, using fallback:", fetchErr);
      }
    }

    // Generate a unique ticket ID
    const ticketId = `TKT-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    // Dispatch the email
    const emailSent = await sendTicketEmail(email, ticketId, eventDetails);

    console.log(`Ticket ${ticketId} → email ${emailSent ? "sent" : "FAILED"} to ${email}`);

    res.status(200).json({
      success: true,
      message: "Ticket purchased successfully!",
      ticketId,
      emailSent: emailSent ? "Sent to inbox" : "Failed to send (check .env credentials)",
      event: eventDetails,
      purchaseTime: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in purchaseTicket:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
};
