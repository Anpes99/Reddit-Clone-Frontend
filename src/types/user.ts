import type { SubredditModeratorRole } from "../enums/subreddit.enum";

export type JoinedSubreddit = {
  id: number;
  name: string;
  iconUrl: string | null;
};

export type RatedPost = { id: number; rating: -1 | 0 | 1 };

export type ModeratedSubreddit = {
  name: string;
  role: SubredditModeratorRole;
};

export type CurrentUser = {
  token: string;
  id: number;
  username: string;
  avatarImageUrl: string | null;
  subreddits: JoinedSubreddit[];
  ratedPosts: RatedPost[];
  moderatedSubreddits: ModeratedSubreddit[];
};
