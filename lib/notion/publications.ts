import { notion } from "./client";
import type { Publication } from "@/lib/types/publication";
import type { QueryDataSourceResponse } from "@notionhq/client/build/src/api-endpoints";

export async function getNotionPublications(): Promise<Publication[]> {
  const response = await notion.dataSources.query({
    data_source_id: process.env.NOTION_DATA_SOURCE_ID!,
    sorts: [
      {
        property: "Feed",
        direction: "ascending",
      },
    ],
  });

  return response.results.map(
    (page: QueryDataSourceResponse["results"][number]) => ({
      id: page.id,
      title: page.properties.Nombre.title[0]?.plain_text ?? "",
      coverUrl:
        page.properties.Portada.files[0]?.file?.url ??
        "https://picsum.photos/400/500",
      feed: page.properties.Feed.number ?? 999,
    })
  );
}