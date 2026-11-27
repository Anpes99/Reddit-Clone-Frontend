import type { SubredditModeratorRole } from "../enums/subreddit.enum";
import type { IsoDateString } from "./common";

export type Subreddit = {
  id: number;
  name: string;
  description: string;
  creatorId: number;
  iconUrl: string | null;
  subredditPageBackgroundImageUrl: string | null;
  memberCount: number;
  createdAt: IsoDateString;
  updatedAt: IsoDateString;
};

export type SubredditModerator = {
  username: string;
  avatarImageUrl: string | null;
  role: SubredditModeratorRole;
};

export type SubredditDetails = Subreddit & {
  moderators: SubredditModerator[];
};
