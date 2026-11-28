import type { FeedPost } from "./post";
import type { RatedPost } from "./user";

export type FetchPostsResponse = {
  posts: FeedPost[];
  totalCount: number;
};

export type FetchMorePostsPayload = {
  order: string;
  sortBy: string;
  offset: number;
  subredditId?: number;
};

export type FetchTopPostsPayload = {
  offset: number;
  subredditId?: number;
};

export type VoteResult =
  { success: true; newRating: RatedPost["rating"] } | { success: false };

export type ClientToServerEvents = {
  likePost: (
    payload: { postId: number },
    cb: (result: VoteResult) => void,
  ) => void;
  dislikePost: (
    payload: { postId: number },
    cb: (result: VoteResult) => void,
  ) => void;
  likeComment: (payload: { commentId: number }) => void;
  dislikeComment: (payload: { commentId: number }) => void;
  fetch_more_posts: (
    payload: FetchMorePostsPayload,
    cb: (result: FetchPostsResponse) => void,
  ) => void;
  fetch_top_posts: (
    payload: FetchTopPostsPayload,
    cb: (result: FetchPostsResponse) => void,
  ) => void;
};

export type ServerToClientEvents = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- placeholder until server events are typed
  [event: string]: (...args: any[]) => void;
};
