import type { Publication } from "@/lib/types/publication";

export interface PublicationRepository {
  getAll(): Promise<Publication[]>;
  /**
   * Updates the Feed order for each publication.
   * Will sync to Notion when the integration is enabled.
   */
  updateFeedOrder(publications: Publication[]): Promise<void>;
}
