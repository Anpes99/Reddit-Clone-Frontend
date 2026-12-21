import { useEffect, useRef, useState } from "react";
import socket from "../shared/lib/socket";
import type { FeedPost } from "../types/post";
import type { FetchPostsResponse, PostsCursor } from "../types/socket";

export type PostSort = "new" | "top";

type UseGetPostsParams = {
  queryParamSort: PostSort;
  subredditId?: number;
};

const fetchPostsPage = (
  sort: PostSort,
  cursor: PostsCursor | null,
  subredditId: number | undefined,
  cb: (data: FetchPostsResponse) => void,
) => {
  const payload = { cursor, subredditId };
  if (sort === "new") socket.emit("fetch_new_posts", payload, cb);
  else socket.emit("fetch_top_posts", payload, cb);
};

const useGetPosts = ({ queryParamSort, subredditId }: UseGetPostsParams) => {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [nextCursor, setNextCursor] = useState<PostsCursor | null>(null);
  // Increased whenever the feed is reset (new sort/subreddit), so
  // "load more" responses for the previous feed can be dropped.
  const feedGenerationRef = useRef(0);

  //////////////////   GET INITIAL POSTS  /////////////////////////////////////////////////////////////////////////////////////
  useEffect(() => {
    // ignore responses for a previous sort/subreddit
    //  instead of letting them overwrite the feed.
    let ignore = false;
    feedGenerationRef.current += 1;

    const runUseEffectFunction = async () => {
      setLoading(true);
      setPosts([]);
      setNextCursor(null);

      fetchPostsPage(queryParamSort, null, subredditId, (data) => {
        if (ignore) return;
        setPosts(data.posts);
        setNextCursor(data.nextCursor);
        setLoading(false);
      });
    };
    runUseEffectFunction();

    return () => {
      ignore = true;
    };
  }, [subredditId, queryParamSort]);

  //////////////////////////////////// GET MORE  POSTS ///////////////////////////////////////////////////
  const fetchMorePosts = (orderType: PostSort) => {
    if (!nextCursor) return;

    const generation = feedGenerationRef.current;
    setLoading(true);
    fetchPostsPage(orderType, nextCursor, subredditId, (data) => {
      if (feedGenerationRef.current !== generation) return;
      setPosts((curPosts) => [...curPosts, ...data.posts]);
      setNextCursor(data.nextCursor);
      setLoading(false);
    });
  };

  return [fetchMorePosts, loading, posts] as const;
};

export default useGetPosts;
