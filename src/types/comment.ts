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
