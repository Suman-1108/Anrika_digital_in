import { apiClient, extractApiError } from "@/lib/api-client";

export interface ChatbotHistoryItem {
  sender: "user" | "bot" | string;
  text: string;
}

export interface ChatbotResponse {
  reply: string;
  source?: string;
  suggestWhatsApp?: boolean;
  suggestContact?: boolean;
  suggestServices?: boolean;
  whatsappUrl?: string;
  error?: string;
}

export async function sendChatbotMessage(
  message: string,
  history: ChatbotHistoryItem[] = []
): Promise<ChatbotResponse> {
  try {
    const { data } = await apiClient.post("/chatbot/message", {
      message,
      history,
    });
    return data;
  } catch (err) {
    throw new Error(extractApiError(err, "Failed to get assistant reply."));
  }
}
