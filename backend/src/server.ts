import express from "express";
import cors from "cors";
import { createServer } from "http";
import dotenv from "dotenv";
import { connectToDatabase } from "./config/database.config.ts";
import logger from "./utils/logger.ts";
dotenv.config();
const app = express();

const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const server = createServer(app);

// start server with database connection

async function startServer() {
  try {
    await connectToDatabase();
    server.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error("Error starting server", error);
    process.exit(1);
  }
}

startServer();
