export type SubscriberStatus = "pending" | "confirmed";

export type Subscriber = {
  id: string;
  email: string;
  created_at: string;
  status: SubscriberStatus;
  confirmed_at: string | null;
};

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
