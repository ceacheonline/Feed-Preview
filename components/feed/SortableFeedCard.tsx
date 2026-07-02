"use client";

import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";

import { FeedCard } from "./FeedCard";
import type { Publication } from "@/lib/types/publication";

type SortableFeedCardProps = {
  publication: Publication;
};

export function SortableFeedCard({
  publication,
}: SortableFeedCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: publication.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <FeedCard publication={publication} />
    </div>
  );
}