/** What the visitor wants to talk about. `other` also covers a visitor who does not choose. */
export type ContactTopic = "seller" | "buyer" | "international" | "referral" | "other";

export const CONTACT_TOPICS: readonly ContactTopic[] = ["seller", "buyer", "international", "referral", "other"];

export const isContactTopic = (value: string | null | undefined): value is ContactTopic =>
  CONTACT_TOPICS.includes(value as ContactTopic);

export interface Reach {
  email: string;
  phone: string;
}

/**
 * Reads the single "phone or email" field. Accepts either, or both in one line.
 * Returns null when neither can be used to reply.
 */
export function parseReach(value: string): Reach | null {
  const email = value.match(/[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+/)?.[0].replace(/[.)]+$/, "") ?? "";
  const rest = email ? value.replace(email, " ") : value;
  const phone = rest.match(/\+?\(?\d[\d\s().-]{6,}\d/)?.[0].trim() ?? "";
  const digits = phone.replace(/\D/g, "").length;
  const usable = digits >= 9 && digits <= 15 ? phone : "";
  return email || usable ? { email, phone: usable } : null;
}

/**
 * How a topic reaches the CRM. `desk` and `inquiryIntent` are the two fields that
 * hubspotSync.classifyInquiry reads, so a visitor who chooses Selling arrives as a
 * seller, and one who chooses nothing arrives for review instead of being guessed.
 */
export function topicFields(topic: ContactTopic | null, desk?: string): { desk: string; inquiryIntent: string } {
  if (topic === "seller") return { desk: "", inquiryIntent: "seller" };
  if (topic === "buyer") return { desk: "buyer", inquiryIntent: "buyer" };
  if (topic === "international") return { desk: desk || "global", inquiryIntent: "professional" };
  if (topic === "referral") return { desk: "referral", inquiryIntent: "professional" };
  return { desk: "", inquiryIntent: topic === "other" ? "unsure" : "" };
}

/** Global Desk segments that links may carry in `?desk=`. */
const DESKS = ["spain-developer", "spain-agency", "global"];

/** What the link that brought the visitor already says. Nothing is chosen for a plain visit. */
export function contactArrival(params: URLSearchParams): { topic?: ContactTopic; desk: string } {
  const requested = params.get("desk") ?? "";
  const desk = DESKS.includes(requested) ? requested : "";
  const intent = params.get("intent");
  return { desk, topic: desk ? "international" : isContactTopic(intent) ? intent : undefined };
}
