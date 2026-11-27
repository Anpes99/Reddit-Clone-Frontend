export const SubredditModeratorRole = Object.freeze({
  OWNER: "owner",
  MODERATOR: "moderator",
  MODERATOR_LIMITED: "moderator_limited",
});
export type SubredditModeratorRole =
  (typeof SubredditModeratorRole)[keyof typeof SubredditModeratorRole];

export const SubredditPermissions = Object.freeze({
  POSTS_MANAGE: "posts.manage",
  USERS_MANAGE: "users.manage",
  SETTINGS_MANAGE: "settings.manage",
  MODERATORS_MANAGE: "moderators.manage",
});
export type SubredditPermission =
  (typeof SubredditPermissions)[keyof typeof SubredditPermissions];
