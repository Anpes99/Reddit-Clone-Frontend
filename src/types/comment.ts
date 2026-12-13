import type { IsoDateString } from "./common";

export type Comment = {
  id: number;
  postId: number;
  userId: number | null; // null when user deleted
  commentId: number | null;
  upVotes: number;
  downVotes: number;
  directReplyToPost: boolean;
  text: string;
  descendantCount: number;
  isDeleted: boolean;
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
};

export type PostComment = Comment & {
  user: { username: string; avatarImageUrl: string | null };
};

export type PostCommentsCursor = {
  createdAt: IsoDateString;
  id: number;
  score?: number;
};

export type PostCommentsResponse = {
  comments: PostComment[];
  nextCursor: PostCommentsCursor | null;
};
