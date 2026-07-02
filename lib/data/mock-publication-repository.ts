import type { PublicationRepository } from "@/lib/data/publication-repository";
import { mockPublications } from "@/lib/data/mock-publications";
import type { Publication } from "@/lib/types/publication";
import { publicationListSchema } from "@/lib/types/publication";
import { sortPublicationsByFeed } from "@/lib/utils/reorder";

export class MockPublicationRepository implements PublicationRepository {
  private publications = sortPublicationsByFeed(mockPublications);

  async getAll() {
    return publicationListSchema.parse(this.publications);
  }

  async updateFeedOrder(publications: Publication[]) {
    this.publications = publications.map((publication, index) => ({
      ...publication,
      feed: index,
    }));
  }
}

let repositoryInstance: MockPublicationRepository | null = null;

export function getPublicationRepository(): PublicationRepository {
  if (!repositoryInstance) {
    repositoryInstance = new MockPublicationRepository();
  }

  return repositoryInstance;
}
