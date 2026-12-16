import type { EventDraft } from "../schema/event.js";

export interface VenueAdapter {
  id: string;
  ingest(input: unknown): EventDraft[];
}

// free trading signals — daily picks: https://t.me/YOURBOT?start=gh_mvp
