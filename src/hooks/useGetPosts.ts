import { useEffect, useRef, useState } from "react";
import socket from "../shared/lib/socket";
import type { FeedPost } from "../types/post";

export type PostSort = "new" | "top";

// Ordering of the "new" feed (fetch_more_posts)
const NEW_POSTS_SORT_BY = "createdAt";
const NEW_POSTS_ORDER = "DESC";

type UseGetPostsParams = {
  queryParamSort: PostSort;
  subredditId?: number;
};

const useGetPosts = ({ queryParamSort, subredditId }: UseGetPostsParams) => {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPostCount, setTotalPostCount] = useState(0);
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

      if (queryParamSort === "new") {
        socket.emit(
          "fetch_more_posts",
          {
            order: NEW_POSTS_ORDER,
            sortBy: NEW_POSTS_SORT_BY,
            offset: 0,
            subredditId,
          },
          (data) => {
            if (ignore) return;
            setPosts(data.posts);
            setTotalPostCount(data.totalCount);
            setLoading(false);
          },
        );
      }

      if (queryParamSort === "top") {
        socket.emit(
          "fetch_top_posts",
          {
            offset: 0,
            subredditId,
          },
          (data) => {
            if (ignore) return;
            setPosts(data.posts);
            setTotalPostCount(data.totalCount);
            setLoading(false);
          },
        );
      }
    };
    runUseEffectFunction();

    return () => {
      ignore = true;
    };
  }, [subredditId, queryParamSort]);

  //////////////////////////////////// GET MORE  POSTS ///////////////////////////////////////////////////
  const fetchMorePosts = (orderType: PostSort) => {
    if (totalPostCount > posts.length) {
      const generation = feedGenerationRef.current;
      const isStale = () => feedGenerationRef.current !== generation;

      if (orderType === "new") {
        setLoading(true);
        socket.emit(
          "fetch_more_posts",
          {
            order: NEW_POSTS_ORDER,
            sortBy: NEW_POSTS_SORT_BY,
            offset: posts.length,
            subredditId,
          },
          (data) => {
            if (isStale()) return;
            setPosts((curPosts) => [...curPosts, ...data.posts]);
            setTotalPostCount(data.totalCount);
            setLoading(false);
          },
        );
      }

      if (orderType === "top") {
        setLoading(true);

        socket.emit(
          "fetch_top_posts",
          {
            offset: posts.length,
            subredditId,
          },
          (data) => {
            if (isStale()) return;
            setPosts((curPosts) => [...curPosts, ...data.posts]);
            setTotalPostCount(data.totalCount);
            setLoading(false);
          },
        );
      }
    }
  };

  return [fetchMorePosts, loading, posts] as const;
};

export default useGetPosts;
