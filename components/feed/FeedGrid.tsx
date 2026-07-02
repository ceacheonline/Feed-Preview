"use client";

import {
  DndContext,
  closestCenter,
  type DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import type { Publication } from "@/lib/types/publication";
import { SortableFeedCard } from "./SortableFeedCard";

type FeedGridProps = {
  publications: Publication[];
  onReorder: (publications: Publication[]) => void;
};

export function FeedGrid({
  publications,
  onReorder,
}: FeedGridProps) {
  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = publications.findIndex(
      (publication) => publication.id === active.id
    );

    const newIndex = publications.findIndex(
      (publication) => publication.id === over.id
    );

    onReorder(arrayMove(publications, oldIndex, newIndex));
  }

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={publications.map((publication) => publication.id)}
        strategy={rectSortingStrategy}
      >
        <div className="grid grid-cols-3 gap-x-[3px] gap-y-12">
          {publications.map((publication) => (
            <SortableFeedCard
              key={publication.id}
              publication={publication}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}