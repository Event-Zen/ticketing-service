import "dotenv/config";
import { createApp } from "./app";

const port = Number(process.env.PORT || 4001);

createApp().listen(port, () => {
  console.log(`ticketing-service successfully mapped on http://localhost:${port}`);
});
