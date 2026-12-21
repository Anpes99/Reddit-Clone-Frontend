import type { Comment } from "./comment";
import type { FeedPost, Post } from "./post";

export type UserPageContentType = "posts" | "comments" | "overview";
export type UserPageSortBy = "new" | "top";

type AuthorRef = { username: string };
type SubredditRef = { name: string; iconUrl: string | null };
type ParentCommentRef = { id: number; user: AuthorRef | null } | null;

type UserFeedPost = Post & { user: AuthorRef; subreddit: SubredditRef };

type UserFeedComment = Comment & {
  user: AuthorRef;
  post: { id: number; title: string; subreddit: SubredditRef };
  subreddit: SubredditRef;
  parentComment: ParentCommentRef;
};

type UserOverviewFeedPost = FeedPost & { post: null };
type UserOverviewFeedComment = Pick<
  Comment,
  "id" | "text" | "upVotes" | "downVotes" | "createdAt"
> & {
  user: AuthorRef;
  subreddit: SubredditRef;
  post: { id: number; title: string };
  parentComment: ParentCommentRef;
};

export type UserFeedItem =
  | { type: "post"; data: UserFeedPost | UserOverviewFeedPost }
  | { type: "comment"; data: UserFeedComment | UserOverviewFeedComment };

export type UserFeedCursor = {
  createdAt: string;
  id: number;
  score?: number;
  type?: UserFeedItem["type"];
};

export type UserFeedResponse = {
  feedItems: UserFeedItem[];
  // null on the last page
  nextCursor: UserFeedCursor | null;
};
