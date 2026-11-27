import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { handleDislikePost, handleLikePost } from "../../../shared/utils/utils";
import { setLoginVisible } from "../../../app/slices/appSlice";
import { ArrowSmUpIcon } from "@heroicons/react/outline";
import { ArrowSmDownIcon } from "@heroicons/react/outline";
import socket from "../../../shared/lib/socket";

const PostLikes = ({ post, className }) => {
  const [liveVotesChanged, setLiveVotesChanged] = useState(0);
  const [prevPost, setPrevPost] = useState(post);
  if (post !== prevPost) {
    setPrevPost(post);
    setLiveVotesChanged(0);
  }
  const likes = post.upVotes - post.downVotes + liveVotesChanged;

  useEffect(() => {
    const handleLikesChanged = ({ postId, pointsToAddOrMinus }) => {
      if (postId === post.id) {
        setLiveVotesChanged(
          (curLiveVotesChanged) => curLiveVotesChanged + pointsToAddOrMinus,
        );
      }
    };

    socket.on("post_likes_changed", handleLikesChanged);

    return () => {
      socket.off("post_likes_changed", handleLikesChanged);
    };
  }, [post.id]);

  return (
    <p className={className}>
      <>{likes}</>
    </p>
  );
};

const PostVotingArrows = ({ post, numberColor }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.app.user);
  const [loading, setLoading] = useState(false);
  const userRating =
    user?.ratedPosts?.find((p) => p.id === post?.id)?.rating ?? null;

  return (
    <>
      <ArrowSmUpIcon
        role="button"
        aria-hidden={false}
        aria-label="Upvote"
        aria-pressed={userRating === 1}
        onClick={async () => {
          if (user) {
            if (loading) {
              return;
            }
            setLoading(true);
            await handleLikePost(post, user, dispatch);
            setLoading(false);
          } else {
            dispatch(setLoginVisible(true));
          }
        }}
        className={`h-7  ${
          userRating === 1 ? "text-red-500" : "text-gray-450"
        } hover:text-red-500 cursor-pointer`}
      />
      <PostLikes
        className={`px-1 font-bold text-sm ${
          numberColor ? numberColor : "text-black"
        }`}
        post={post}
      />
      <ArrowSmDownIcon
        role="button"
        aria-hidden={false}
        aria-label="Downvote"
        aria-pressed={userRating === -1}
        onClick={async () => {
          if (user) {
            if (loading) {
              return;
            }
            setLoading(true);
            await handleDislikePost(post, user, dispatch);
            setLoading(false);
          } else {
            dispatch(setLoginVisible(true));
          }
        }}
        className={`h-7  hover:text-blue-500 cursor-pointer ${
          userRating === -1 ? "text-blue-500" : "text-gray-450"
        }   `}
      />
    </>
  );
};

export default PostVotingArrows;
