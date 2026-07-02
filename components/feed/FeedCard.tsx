import Image from "next/image";

import type { Publication } from "@/lib/types/publication";

type FeedCardProps = {
  publication: Publication;
};

export function FeedCard({ publication }: FeedCardProps) {
  return (
    <article>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-50">
        <Image
          src={publication.coverUrl}
          alt={publication.title}
          fill
          sizes="(max-width: 760px) 33vw, 250px"
          className="object-cover"
        />
      </div>
      <h2 className="mt-3 line-clamp-2 text-xs font-normal leading-relaxed text-title">
        {publication.title}
      </h2>
    </article>
  );
}
