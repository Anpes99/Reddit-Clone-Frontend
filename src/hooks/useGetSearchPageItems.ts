import { useCallback, useEffect, useState } from "react";
import Axios from "../shared/lib/axios";
import type {
  SearchItem,
  SearchItemsType,
  SearchOrderType,
  SearchPostsCursor,
  SearchPostsResponse,
  SearchSubredditsResponse,
} from "../types/search";

type UseGetSearchPageItemsParams = {
  queryParamSort: string;
  itemsType: SearchItemsType;
  searchQuery: string | null;
};

type SearchResultsState = {
  key: string | null;
  items: SearchItem[];
  nextCursor: SearchPostsCursor | null;
  nextOffset: number | null;
};

type FetchSearchPageParams = {
  itemsType: SearchItemsType;
  searchQuery: string | null;
  orderType: SearchOrderType;
  offset: number;
  cursor: SearchPostsCursor | null;
};

type SearchPage = {
  items: SearchItem[];
  nextCursor: SearchPostsCursor | null;
  nextOffset: number | null;
};

const PAGE_SIZE = 20;

const MAX_SEARCH_RESULTS = 1000;
const emptyResults: SearchResultsState = {
  key: null,
  items: [],
  nextCursor: null,
  nextOffset: null,
};

const fetchSearchPage = async ({
  itemsType,
  searchQuery,
  orderType,
  offset,
  cursor,
}: FetchSearchPageParams): Promise<SearchPage> => {
  if (itemsType === "communities") {
    const result = await Axios.post<SearchSubredditsResponse>(
      `/api/search/subreddits`,
      {
        searchQuery,
        offset,
        limit: PAGE_SIZE,
      },
    );
    return {
      items: result.data.subreddits,
      nextCursor: null,
      nextOffset: result.data.nextOffset,
    };
  }

  const result = await Axios.post<SearchPostsResponse>(`/api/search/posts`, {
    searchQuery,
    limit: PAGE_SIZE,
    orderType,
    ...(orderType === "TOP" ? { offset } : { cursor }),
  });
  return {
    items: result.data.posts,
    nextCursor: result.data.nextCursor ?? null,
    nextOffset: result.data.nextOffset ?? null,
  };
};

const useGetSearchPageItems = ({
  queryParamSort,
  itemsType,
  searchQuery,
}: UseGetSearchPageItemsParams) => {
  const orderType: SearchOrderType = queryParamSort === "TOP" ? "TOP" : "NEW";

  const queryKey = `${itemsType}|${orderType}|${searchQuery}`;
  const [results, setResults] = useState(emptyResults);
  const [loadingMore, setLoadingMore] = useState(false);

  const isCurrent = results.key === queryKey;
  const items = isCurrent ? results.items : emptyResults.items;
  const loading = !isCurrent || loadingMore;

  //////////////////   GET INITIAL POSTS/SUBREDDITS  /////////////////////////////////////////////////////////////////////////////////////
  useEffect(() => {
    let ignore = false;

    fetchSearchPage({
      itemsType,
      searchQuery,
      orderType,
      offset: 0,
      cursor: null,
    })
      .then((page) => {
        if (ignore) return;
        setResults({
          key: queryKey,
          items: page.items,
          nextCursor: page.nextCursor,
          nextOffset: page.nextOffset,
        });
      })
      .catch(() => {
        if (!ignore) setResults({ ...emptyResults, key: queryKey });
      });

    return () => {
      ignore = true;
    };
  }, [queryKey, itemsType, searchQuery, orderType]);

  //////////////////////////////////// GET MORE  POSTS ///////////////////////////////////////////////////
  const usesCursor = itemsType === "posts" && orderType === "NEW";
  const serverHasMore = usesCursor
    ? results.nextCursor !== null
    : results.nextOffset !== null;
  const hasMore = serverHasMore && results.items.length < MAX_SEARCH_RESULTS;

  const fetchMoreItems = useCallback(async () => {
    if (!isCurrent || loadingMore || !hasMore) {
      return;
    }
    setLoadingMore(true);
    try {
      const page = await fetchSearchPage({
        itemsType,
        searchQuery,
        orderType,
        offset: results.nextOffset ?? 0,
        cursor: results.nextCursor,
      });
      setResults((current) =>
        current.key === queryKey
          ? {
              ...current,
              items: [...current.items, ...page.items],
              nextCursor: page.nextCursor,
              nextOffset: page.nextOffset,
            }
          : current,
      );
    } finally {
      setLoadingMore(false);
    }
  }, [
    isCurrent,
    loadingMore,
    hasMore,
    results.nextCursor,
    results.nextOffset,
    itemsType,
    searchQuery,
    orderType,
    queryKey,
  ]);

  return [fetchMoreItems, loading, items] as const;
};

export default useGetSearchPageItems;
