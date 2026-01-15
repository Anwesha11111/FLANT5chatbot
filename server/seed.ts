
import { db } from "./db";
import { conversations, messages } from "@shared/schema";

async function seed() {
  const existing = await db.select().from(conversations).limit(1);
  if (existing.length > 0) return;

  const [chat] = await db.insert(conversations).values({
    title: "Welcome to FLAN-T5 Chat",
  }).returning();

  await db.insert(messages).values([
    {
      conversationId: chat.id,
      role: "assistant",
      content: "Hello! I am your FLAN-T5 powered assistant (simulated). How can I help you today?",
    }
  ]);
  console.log("Database seeded!");
}

seed().catch(console.error);
