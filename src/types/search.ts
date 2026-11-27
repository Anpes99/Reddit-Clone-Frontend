import type { FeedPost } from "./post";
import type { Subreddit } from "./subreddit";

export type SearchItemsType = "posts" | "communities";
export type SearchOrderType = "NEW" | "TOP";

export type SearchPost = Omit<FeedPost, "user">;

export type SearchPostsResponse = {
  posts: SearchPost[];
  totalCount: number;
  searchWordEmbedding?: string;
};

export type SearchSubreddit = Pick<
  Subreddit,
  "id" | "name" | "description" | "memberCount" | "iconUrl"
> & {
  onlineUserCount: number;
};

export type SearchSubredditsResponse = {
  subreddits: SearchSubreddit[];
  totalCount: number;
};

export type SearchItem = SearchPost | SearchSubreddit;
