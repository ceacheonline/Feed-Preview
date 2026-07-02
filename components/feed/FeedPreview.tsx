"use client";

import { FeedGrid } from "@/components/feed/FeedGrid";
import { Header } from "@/components/layout/Header";
import { usePublications } from "@/hooks/usePublications";
import type { Publication } from "@/lib/types/publication";

type FeedPreviewProps = {
  initialPublications: Publication[];
};

export function FeedPreview({ initialPublications }: FeedPreviewProps) {
  const {
    publications,
    isLoading,
    error,
    refresh,
    updatePublications,
  } = usePublications(initialPublications);

  return (
    <>
      <Header onRefresh={refresh} isRefreshing={isLoading} />

      <main className="mx-auto max-w-[760px] px-6 pb-32">
        {error && (
          <p className="mb-6 text-sm text-muted" role="alert">
            {error}
          </p>
        )}

        <FeedGrid
          publications={publications}
          onReorder={updatePublications}
        />
      </main>
    </>
  );
}