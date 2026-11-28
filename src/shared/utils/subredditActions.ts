import axios from "axios";
import { addGlobalNotification, setUser } from "../../app/slices/appSlice";
import type { AppDispatch } from "../../app/store";
import Axios from "../lib/axios";
import type { CurrentUser, JoinedSubreddit } from "../../types/user";

const isRateLimited = (e: unknown) =>
  axios.isAxiosError(e) && e.response?.status === 429;

export const handleJoinSubreddit = async (
  user: CurrentUser,
  subreddit: JoinedSubreddit,
  dispatch: AppDispatch,
) => {
  let res;
  try {
    res = await Axios.post(`/api/subreddits/${subreddit.id}/user`);
  } catch (e) {
    if (!isRateLimited(e)) {
      dispatch(
        addGlobalNotification({
          type: "error",
          message: "Couldn't join the community. Please try again.",
        }),
      );
    }
    return;
  }
  if (res.status === 200) {
    const updatedUser = {
      ...user,
      subreddits: [
        ...user.subreddits,
        { id: subreddit.id, name: subreddit.name, iconUrl: subreddit.iconUrl },
      ],
    };

    dispatch(setUser(updatedUser));
  }
};

export const handleLeaveSubreddit = async (
  user: CurrentUser,
  subreddit: Pick<JoinedSubreddit, "id">,
  dispatch: AppDispatch,
) => {
  let res;
  try {
    res = await Axios.delete(`/api/subreddits/${subreddit.id}/user`);
  } catch (e) {
    if (!isRateLimited(e)) {
      dispatch(
        addGlobalNotification({
          type: "error",
          message: "Couldn't leave the community. Please try again.",
        }),
      );
    }
    return;
  }
  if (res.status === 204) {
    const updatedUser = {
      ...user,
      subreddits: user.subreddits.filter(
        (userJoinedSubreddit) => userJoinedSubreddit.id !== subreddit.id,
      ),
    };

    dispatch(setUser(updatedUser));
  }
};
