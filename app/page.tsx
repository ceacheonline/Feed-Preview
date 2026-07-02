import { FeedPreview } from "@/components/feed/FeedPreview";
import { getNotionPublications } from "@/lib/notion/publications";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const initialPublications = await getNotionPublications();

  return (
    <div className="min-h-screen bg-background">
      <FeedPreview initialPublications={initialPublications} />
    </div>
  );
}