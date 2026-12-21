import type { FeedPost } from "./post";
import type { Subreddit } from "./subreddit";

export type SearchItemsType = "posts" | "communities";
export type SearchOrderType = "NEW" | "TOP";

export type SearchPost = Omit<FeedPost, "user">;

export type SearchPostsCursor = Pick<SearchPost, "createdAt" | "id">;

export type SearchPostsResponse = {
  posts: SearchPost[];
  nextCursor?: SearchPostsCursor | null;
  nextOffset?: number | null;
};

export type SearchSubreddit = Pick<
  Subreddit,
  "id" | "name" | "description" | "memberCount" | "iconUrl"
> & {
  onlineUserCount: number;
};

export type SearchSubredditsResponse = {
  subreddits: SearchSubreddit[];
  nextOffset: number | null;
};

export type SearchItem = SearchPost | SearchSubreddit;
