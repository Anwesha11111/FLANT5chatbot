// We are using the integration's storage implementation
// Re-exporting it here to satisfy the template structure if needed, 
// but primarily we will use the one in server/replit_integrations/chat/storage.ts
import { chatStorage } from "./replit_integrations/chat/storage";

export const storage = chatStorage;
