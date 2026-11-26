// Dates arrive as ISO 8601 strings in JSON
type IsoDateString = string;

export type Post = {
  id: number;
  userId: number;
  subredditId: number;
  upVotes: number;
  downVotes: number;
  title: string;
  text: string;
  imageUrl: string | null;
  commentCount: number;
  safe: boolean | null;
  moderationStatus:
    "pending" | "completed" | "failed" | "review_required" | null;
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
};

// Posts sent by the fetch_more_posts / fetch_top_posts socket events
export type FeedPost = Pick<
  Post,
  | "id"
  | "title"
  | "imageUrl"
  | "upVotes"
  | "downVotes"
  | "commentCount"
  | "createdAt"
> & {
  user: { username: string };
  subreddit: { name: string; iconUrl: string | null };
};
