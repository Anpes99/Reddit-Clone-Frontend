import { useCallback, useEffect, useState } from "react";
import Axios from "../shared/lib/axios";
import type {
  PostComment,
  PostCommentsCursor,
  PostCommentsResponse,
} from "../types/comment";

type CommentsState = {
  key: string | null;
  comments: PostComment[];
  nextCursor: PostCommentsCursor | null;
};

const emptyComments: CommentsState = {
  key: null,
  comments: [],
  nextCursor: null,
};

const useGetPostComments = (
  postId: number | string,
  sortBy: string | null,
  order: string | null,
) => {
  const queryKey = `${postId}|${sortBy}|${order}`;
  const [state, setState] = useState(emptyComments);
  const [loadingMore, setLoadingMore] = useState(false);

  const isCurrent = state.key === queryKey;

  useEffect(() => {
    let ignore = false;

    Axios.get<PostCommentsResponse>(`/api/comments/post/${postId}`, {
      params: { sortBy: sortBy || undefined, order: order || undefined },
    })
      .then((result) => {
        if (ignore) return;
        setState({
          key: queryKey,
          comments: result.data.comments,
          nextCursor: result.data.nextCursor,
        });
      })
      .catch(() => {
        if (!ignore) setState({ ...emptyComments, key: queryKey });
      });

    return () => {
      ignore = true;
    };
  }, [queryKey, postId, sortBy, order]);

  const fetchMoreComments = useCallback(async () => {
    if (!isCurrent || loadingMore || !state.nextCursor) {
      return;
    }
    setLoadingMore(true);
    try {
      const result = await Axios.get<PostCommentsResponse>(
        `/api/comments/post/${postId}`,
        {
          params: {
            sortBy: sortBy || undefined,
            order: order || undefined,
            cursor: state.nextCursor,
          },
        },
      );
      setState((current) =>
        current.key === queryKey
          ? {
              ...current,
              comments: [...current.comments, ...result.data.comments],
              nextCursor: result.data.nextCursor,
            }
          : current,
      );
    } catch {
      // keep the loaded comments; the button stays to retry
    } finally {
      setLoadingMore(false);
    }
  }, [
    isCurrent,
    loadingMore,
    state.nextCursor,
    postId,
    sortBy,
    order,
    queryKey,
  ]);

  return {
    comments: isCurrent ? state.comments : emptyComments.comments,
    loading: !isCurrent,
    loadingMore,
    hasMoreComments: isCurrent && state.nextCursor !== null,
    fetchMoreComments,
  };
};

export default useGetPostComments;
