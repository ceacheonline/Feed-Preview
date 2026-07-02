"use client";

import { useCallback, useState } from "react";

import type { Publication } from "@/lib/types/publication";
import { publicationListSchema } from "@/lib/types/publication";

export function usePublications(initialPublications: Publication[]) {
  const [publications, setPublications] = useState(initialPublications);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/publications");

      if (!response.ok) {
        throw new Error("Failed to fetch publications");
      }

      const data = publicationListSchema.parse(await response.json());
      setPublications(data);
    } catch {
      setError("No fue posible actualizar las publicaciones.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updatePublications = useCallback(
    async (newPublications: Publication[]) => {
      // Actualiza inmediatamente la interfaz
      setPublications(newPublications);

      // Calcula el nuevo orden para Notion
      const payload = newPublications.map((publication, index) => ({
        id: publication.id,
        feed: (index + 1) * 10,
      }));

      try {
        const response = await fetch("/api/publications", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error("No fue posible guardar el nuevo orden.");
        }
      } catch {
        setError("No fue posible guardar el nuevo orden.");
      }
    },
    []
  );

  return {
    publications,
    isLoading,
    error,
    refresh,
    updatePublications,
  };
}