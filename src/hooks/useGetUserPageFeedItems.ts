import { useCallback, useEffect, useState } from "react";
import Axios from "../shared/lib/axios";
import type {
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
  totalCount: number;
};

export const feedItemKey = (item: UserFeedItem) =>
  `${item.type}-${item.data.id}`;

const emptyFeed: FeedState = { key: null, items: [], totalCount: 0 };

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
      params: { offset: 0, contentType, sortByType, getTotalCount: true },
    })
      .then((result) => {
        if (ignore) return;
        setFeed({
          key: queryKey,
          items: result.data.feedItems,
          totalCount: result.data.totalCount ?? 0,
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
    if (!isCurrent || loadingMore || feed.totalCount <= feed.items.length) {
      return;
    }
    setLoadingMore(true);
    try {
      const result = await Axios.get<UserFeedResponse>(
        `api/users/${username}/feed`,
        {
          params: { offset: feed.items.length, contentType, sortByType },
        },
      );
      setFeed((current) => {
        if (current.key !== queryKey) return current;
        const seen = new Set(current.items.map(feedItemKey));
        const newItems = result.data.feedItems.filter(
          (item) => !seen.has(feedItemKey(item)),
        );
        return { ...current, items: [...current.items, ...newItems] };
      });
    } finally {
      setLoadingMore(false);
    }
  }, [
    isCurrent,
    loadingMore,
    feed.totalCount,
    feed.items.length,
    username,
    contentType,
    sortByType,
    queryKey,
  ]);

  return [fetchMoreItems, loading, items] as const;
};

export default useGetUserPageFeedItems;
