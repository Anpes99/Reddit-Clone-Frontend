import type { FeedPost } from "./post";
import type { RatedPost } from "./user";

export type PostsCursor = Pick<FeedPost, "createdAt" | "id"> & {
  score?: number;
};

export type FetchPostsResponse = {
  posts: FeedPost[];
  nextCursor: PostsCursor | null;
};

export type FetchPostsPayload = {
  cursor: PostsCursor | null;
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
  fetch_new_posts: (
    payload: FetchPostsPayload,
    cb: (result: FetchPostsResponse) => void,
  ) => void;
  fetch_top_posts: (
    payload: FetchPostsPayload,
    cb: (result: FetchPostsResponse) => void,
  ) => void;
};

export type ServerToClientEvents = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- placeholder until server events are typed
  [event: string]: (...args: any[]) => void;
};
