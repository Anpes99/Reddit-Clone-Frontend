import type { FeedPost } from "./post";

export type SearchItemsType = "posts" | "communities";
export type SearchOrderType = "NEW" | "TOP";

export type SearchPost = Omit<FeedPost, "user">;

export type SearchPostsResponse = {
  posts: SearchPost[];
  totalCount: number;
  searchWordEmbedding?: string;
};

export type SearchSubreddit = {
  id: number;
  name: string;
  description: string;
  memberCount: number;
  iconUrl: string | null;
  onlineUserCount: number;
};

export type SearchSubredditsResponse = {
  subreddits: SearchSubreddit[];
  totalCount: number;
};

export type SearchItem = SearchPost | SearchSubreddit;
