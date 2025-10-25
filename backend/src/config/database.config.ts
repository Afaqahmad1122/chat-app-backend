import { PrismaClient } from "../../generated/prisma/client";
import logger from "../utils/logger.js";

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

export async function connectToDatabase() {
  try {
    await prisma.$connect();
    logger.info("Connected to database");
  } catch (error) {
    logger.error("Error connecting to database", error);
    throw error;
  }
}

export async function disconnectDatabase() {
  await prisma.$disconnect();
}

export { prisma };
