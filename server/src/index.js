import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";

dotenv.config();

const port = process.env.PORT || 5000;
const app = createApp();

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Recruitment API running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start API");
    console.error(error.message);
    console.error("Check server/.env MONGODB_URI and make sure MongoDB is running before starting the API.");
    process.exit(1);
  });
