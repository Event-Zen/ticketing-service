import { Router } from "express";
import { purchaseTicket } from "../controllers/ticket.controller";

export const ticketsRouter = Router();

ticketsRouter.get("/", async (_req, res) => {
  res.json([{ id: "t1", eventId: "e1", type: "GENERAL", status: "AVAILABLE" }]);
});

ticketsRouter.post("/purchase", purchaseTicket);