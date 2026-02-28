import { Router } from "express";

export const ticketsRouter = Router();

ticketsRouter.get("/", async (_req, res) => {
  res.json([{ id: "t1", eventId: "e1", type: "GENERAL", status: "AVAILABLE" }]);
});