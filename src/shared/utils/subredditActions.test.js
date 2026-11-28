import { AxiosError } from "axios";
import Axios from "../lib/axios";
import { addGlobalNotification, setUser } from "../../app/slices/appSlice";
import { handleJoinSubreddit, handleLeaveSubreddit } from "./subredditActions";

jest.mock("../lib/axios", () => ({
  __esModule: true,
  default: { post: jest.fn(), delete: jest.fn() },
}));

const responseError = (status) =>
  new AxiosError("Request failed", undefined, undefined, undefined, { status });

beforeEach(() => {
  jest.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("handleJoinSubreddit", () => {
  it("adds the subreddit to the user's joined subreddits", async () => {
    const user = { id: 1, subreddits: [{ id: 1 }] };
    const dispatch = jest.fn();
    Axios.post.mockResolvedValue({ status: 200 });

    await handleJoinSubreddit(
      user,
      { id: 2, name: "cats", iconUrl: null, memberCount: 5, moderators: [] },
      dispatch,
    );

    expect(Axios.post).toHaveBeenCalledWith("/api/subreddits/2/user");
    expect(dispatch.mock.calls[0][0].payload.subreddits).toStrictEqual([
      { id: 1 },
      { id: 2, name: "cats", iconUrl: null },
    ]);
  });

  it("leaves the user unchanged and shows an error when the request fails", async () => {
    const dispatch = jest.fn();
    Axios.post.mockRejectedValue(responseError(500));

    await handleJoinSubreddit({ id: 1, subreddits: [] }, { id: 2 }, dispatch);

    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(
      addGlobalNotification({
        type: "error",
        message: "Couldn't join the community. Please try again.",
      }),
    );
  });

  it("shows an error when the connection is lost", async () => {
    const dispatch = jest.fn();
    Axios.post.mockRejectedValue(
      new AxiosError("Network Error", "ERR_NETWORK"),
    );

    await handleJoinSubreddit({ id: 1, subreddits: [] }, { id: 2 }, dispatch);

    expect(dispatch).toHaveBeenCalledWith(
      addGlobalNotification({
        type: "error",
        message: "Couldn't join the community. Please try again.",
      }),
    );
  });

  it("does not add a second notification when rate limited", async () => {
    const dispatch = jest.fn();
    Axios.post.mockRejectedValue(responseError(429));

    await handleJoinSubreddit({ id: 1, subreddits: [] }, { id: 2 }, dispatch);

    expect(dispatch).not.toHaveBeenCalled();
  });
});

describe("handleLeaveSubreddit", () => {
  it("removes the subreddit from the user's joined subreddits", async () => {
    const user = { id: 1, subreddits: [{ id: 1 }, { id: 2 }] };
    const dispatch = jest.fn();
    Axios.delete.mockResolvedValue({ status: 204 });

    await handleLeaveSubreddit(user, { id: 2 }, dispatch);

    expect(Axios.delete).toHaveBeenCalledWith("/api/subreddits/2/user");
    expect(dispatch).toHaveBeenCalledWith(
      setUser({ id: 1, subreddits: [{ id: 1 }] }),
    );
  });

  it("leaves the user unchanged and shows an error when the request fails", async () => {
    const user = { id: 1, subreddits: [{ id: 2 }] };
    const dispatch = jest.fn();
    Axios.delete.mockRejectedValue(responseError(500));

    await handleLeaveSubreddit(user, { id: 2 }, dispatch);

    expect(dispatch).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(
      addGlobalNotification({
        type: "error",
        message: "Couldn't leave the community. Please try again.",
      }),
    );
  });
});
