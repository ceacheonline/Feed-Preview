import { notion } from "./client";

type FeedUpdate = {
  id: string;
  feed: number;
};

export async function updateFeedOrder(updates: FeedUpdate[]) {
  await Promise.all(
    updates.map((item) =>
      notion.pages.update({
        page_id: item.id,
        properties: {
          Feed: {
            number: item.feed,
          },
        },
      })
    )
  );
}
