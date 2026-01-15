import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export the chat models from the integration to keep schema.ts as the single source of truth
export * from "./models/chat";

// We can add other tables here if needed, but for now the chat models cover the requirements
