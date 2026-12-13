import { useAppSelector } from "../../../../app/hooks";
import useGetPostComments from "../../../../hooks/useGetPostComments";

import SingleCommentAndChildrenCommentsThread from "./SingleCommentAndChildrenCommentsThread";

const PostCommentsSection = ({ post, sortBy, order }) => {
  const user = useAppSelector((state) => state.app.user);
  const { comments, loading, loadingMore, hasMoreComments, fetchMoreComments } =
    useGetPostComments(post.id, sortBy, order);

  return (
    <div className="max-w-full md:max-w-[700px] text-center">
      {!loading && comments.length <= 0 && (
        <p className="text-gray-500">This post doesn't have any comments.</p>
      )}
      {comments.map((comment) => (
        <div key={comment.id} className=" border-gray-300 ">
          <SingleCommentAndChildrenCommentsThread
            post={post}
            user={user}
            comment={comment}
          />
        </div>
      ))}
      {hasMoreComments && (
        <div className="flex justify-start mt-4">
          <button
            onClick={fetchMoreComments}
            disabled={loadingMore}
            className="join-btn py-1 disabled:opacity-60"
          >
            {loadingMore ? "Loading..." : "View more comments"}
          </button>
        </div>
      )}
    </div>
  );
};

export default PostCommentsSection;
