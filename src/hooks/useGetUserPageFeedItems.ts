import { useCallback, useEffect, useState } from "react";
import Axios from "../shared/lib/axios";
import type {
  UserFeedCursor,
  UserFeedItem,
  UserFeedResponse,
  UserPageContentType,
  UserPageSortBy,
} from "../types/userFeed";

type UseGetUserPageFeedItemsParams = {
  username: string;
  contentType: UserPageContentType;
  sortByType: UserPageSortBy;
};

type FeedState = {
  key: string | null;
  items: UserFeedItem[];
  nextCursor: UserFeedCursor | null;
};

export const feedItemKey = (item: UserFeedItem) =>
  `${item.type}-${item.data.id}`;

const emptyFeed: FeedState = { key: null, items: [], nextCursor: null };

const useGetUserPageFeedItems = ({
  username,
  contentType,
  sortByType,
}: UseGetUserPageFeedItemsParams) => {
  const queryKey = `${username}|${contentType}|${sortByType}`;
  const [feed, setFeed] = useState(emptyFeed);
  const [loadingMore, setLoadingMore] = useState(false);

  const isCurrent = feed.key === queryKey;
  const items = isCurrent ? feed.items : emptyFeed.items;
  const loading = !isCurrent || loadingMore;

  //////////////////   GET INITIAL ITEMS  /////////////////////////////////////////////////////////////////////////////////////
  useEffect(() => {
    // Ignore responses from a previous username/tab/sort so a slow request
    // can't overwrite the feed the user has since switched to.
    let ignore = false;

    Axios.get<UserFeedResponse>(`api/users/${username}/feed`, {
      params: { contentType, sortByType },
    })
      .then((result) => {
        if (ignore) return;
        setFeed({
          key: queryKey,
          items: result.data.feedItems,
          nextCursor: result.data.nextCursor,
        });
      })
      .catch(() => {
        if (!ignore) setFeed({ ...emptyFeed, key: queryKey });
      });

    return () => {
      ignore = true;
    };
  }, [queryKey, username, contentType, sortByType]);

  //////////////////////////////////// GET MORE  ITEMS ///////////////////////////////////////////////////
  const fetchMoreItems = useCallback(async () => {
    if (!isCurrent || loadingMore || !feed.nextCursor) {
      return;
    }
    setLoadingMore(true);
    try {
      const result = await Axios.get<UserFeedResponse>(
        `api/users/${username}/feed`,
        { params: { contentType, sortByType, cursor: feed.nextCursor } },
      );
      setFeed((current) =>
        current.key === queryKey
          ? {
              ...current,
              items: [...current.items, ...result.data.feedItems],
              nextCursor: result.data.nextCursor,
            }
          : current,
      );
    } finally {
      setLoadingMore(false);
    }
  }, [
    isCurrent,
    loadingMore,
    feed.nextCursor,
    username,
    contentType,
    sortByType,
    queryKey,
  ]);

  return [fetchMoreItems, loading, items] as const;
};

export default useGetUserPageFeedItems;
