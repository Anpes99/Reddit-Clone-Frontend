import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import {
  handleDislikeComment,
  handleLikeComment,
} from "../../../../shared/utils/utils";
import { setLoginVisible } from "../../../../app/slices/appSlice";
import { ArrowSmUpIcon } from "@heroicons/react/outline";
import { ArrowSmDownIcon } from "@heroicons/react/outline";
import socket from "../../../../shared/lib/socket";

const CommentLikes = ({ comment, className }) => {
  const [liveVotesChanged, setLiveVotesChanged] = useState(0);
  const [prevComment, setPrevComment] = useState(comment);
  if (comment !== prevComment) {
    setPrevComment(comment);
    setLiveVotesChanged(0);
  }
  const likes = comment.upVotes - comment.downVotes + liveVotesChanged;

  useEffect(() => {
    const handleCommentLikesChanged = ({ commentId, ratingToPlusOrMinus }) => {
      if (commentId === comment.id) {
        setLiveVotesChanged((change) => change + ratingToPlusOrMinus);
      }
    };

    socket.on("comment_likes_changed", handleCommentLikesChanged);

    return () => {
      socket.off("comment_likes_changed", handleCommentLikesChanged);
    };
  }, [comment?.id]);

  return (
    <p className={className}>
      <>{likes}</>
    </p>
  );
};

const CommentVotingArrows = ({ comment, numberColor }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.app.user);
  const [loading, setLoading] = useState(false);
  return (
    <>
      <ArrowSmUpIcon
        onClick={async () => {
          if (loading) return;
          if (user) {
            setLoading(true);
            await handleLikeComment(comment.id, user.id);
            setLoading(false);
          } else {
            dispatch(setLoginVisible(true));
          }
        }}
        className={`h-7  "text-gray-450" hover:text-red-500 cursor-pointer`}
      />
      <CommentLikes
        className={`px-1 font-bold text-sm ${
          numberColor ? numberColor : "text-black"
        }`}
        comment={comment}
      />
      <ArrowSmDownIcon
        onClick={async () => {
          if (loading) return;
          if (user) {
            setLoading(true);
            await handleDislikeComment(comment.id, user.id);
            setLoading(false);
          } else {
            dispatch(setLoginVisible(true));
          }
        }}
        className={`h-7  hover:text-blue-500 cursor-pointer  "text-gray-450"   `}
      />
    </>
  );
};

export default CommentVotingArrows;
