import type { RequestStatus } from "@/actions/status";

/** What a provider may set next. Mirrors the backend, which enforces it. */
export const NEXT_STATUS: Partial<Record<RequestStatus, RequestStatus[]>> = {
  assigned: ["in_progress", "closed"],
  in_progress: ["referred", "closed"],
  referred: ["in_progress", "closed"],
};
