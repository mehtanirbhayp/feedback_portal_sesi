/** Single feedback entry - fully anonymous */
export interface Feedback {
  id: string;
  type: string;
  message: string;
  createdAt: string; // ISO timestamp
  reviewed: boolean;
}

/** Feedback type options for dropdown */
export const FEEDBACK_TYPES = [
  "Event Feedback",
  "Board Functioning",
  "Leadership Suggestions",
  "Team Issues",
  "Appreciation",
] as const;

export type FeedbackType = (typeof FEEDBACK_TYPES)[number];
