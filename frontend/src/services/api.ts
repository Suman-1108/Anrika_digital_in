import { JobOpening } from "@/types/careers";
import { sendChatbotMessage } from "@/services/chatbot.service";
import { submitContactEnquiry } from "@/services/contact.service";
import { getCareerJobs } from "@/services/career.service";

export interface ChatHistoryEntry {
  sender: string;
  text: string;
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  description: string;
}

export async function sendChatMessage(
  message: string,
  history: ChatHistoryEntry[]
) {
  return sendChatbotMessage(message, history);
}

export async function submitContactInquiry(payload: ContactSubmissionPayload) {
  return submitContactEnquiry(payload);
}

export async function fetchActiveJobs(): Promise<JobOpening[]> {
  const data = await getCareerJobs(false);
  return data.success && Array.isArray(data.jobs) ? data.jobs : [];
}
