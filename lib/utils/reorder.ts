import type { Publication } from "@/lib/types/publication";

export function reorderPublications(
  publications: Publication[],
  activeId: string,
  overId: string,
): Publication[] {
  const activeIndex = publications.findIndex((item) => item.id === activeId);
  const overIndex = publications.findIndex((item) => item.id === overId);

  if (activeIndex === -1 || overIndex === -1 || activeIndex === overIndex) {
    return publications;
  }

  const next = [...publications];
  const [moved] = next.splice(activeIndex, 1);
  next.splice(overIndex, 0, moved);

  return next.map((publication, index) => ({
    ...publication,
    feed: index,
  }));
}

export function sortPublicationsByFeed(publications: Publication[]): Publication[] {
  return [...publications].sort((a, b) => a.feed - b.feed);
}
