import { useAppSelector } from "../../../../app/hooks";

import SingleCommentAndChildrenCommentsThread from "./SingleCommentAndChildrenCommentsThread";

const PostCommentsSection = ({ post }) => {
  const user = useAppSelector((state) => state.app.user);

  return (
    <div className="max-w-full md:max-w-[700px] text-center">
      {post?.comments?.length <= 0 && (
        <p className="text-gray-500">This post doesn't have any comments.</p>
      )}
      {post.comments?.map((comment) => (
        <div key={comment.id} className=" border-gray-300 ">
          <SingleCommentAndChildrenCommentsThread
            post={post}
            user={user}
            comment={comment}
          />
        </div>
      ))}
    </div>
  );
};

export default PostCommentsSection;
