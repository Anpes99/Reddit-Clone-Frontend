import { useAppDispatch, useAppSelector } from "../../../../app/hooks";
import CommentActionsBar from "./CommentActionsBar";
import Avatar from "./Avatar";
import { useState } from "react";
import TextareaAutosize from "react-textarea-autosize";
import Axios from "../../../../shared/lib/axios";
import { Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import { addGlobalNotification } from "../../../../app/slices/appSlice";
import { hasSubredditPermission } from "../../../../config/moderator-permissions";
import { SubredditPermissions } from "../../../../enums/subreddit.enum";
import { DELETED_COMMENT_TEXT } from "../../../../constants/comment";

const CommentEditSection = ({
  editText,
  setEditText,
  isSaveInProgress,
  canSave,
  onSave,
  onCancel,
}) => {
  return (
    <div className="self-stretch pl-7">
      <TextareaAutosize
        value={editText}
        onChange={(event) => setEditText(event.target.value)}
        maxLength={10000}
        autoFocus
        aria-label="Edit comment"
        className="w-full px-3 pt-2 border min-h-[4rem]"
      />
      <div className="flex justify-end space-x-2 mt-1">
        <button
          onClick={onCancel}
          disabled={isSaveInProgress}
          className="px-3 py-1 text-gray-500 font-semibold hover:bg-gray-100 rounded-full"
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          disabled={!canSave}
          className={`${
            canSave
              ? ""
              : "bg-gray-300 text-gray-400 hover:bg-gray-300 cursor-default"
          } join-btn`}
        >
          {isSaveInProgress ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
};

const SingleCommentInfoAndActions = ({ post, comment }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.app.user);

  const [text, setText] = useState(comment.text);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [isSaveInProgress, setIsSaveInProgress] = useState(false);
  const [isDeleted, setIsDeleted] = useState(!!comment.isDeleted);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeleteInProgress, setIsDeleteInProgress] = useState(false);

  const isAuthor = !!user && user.username === comment.user?.username;
  const moderatorRole = user?.moderatedSubreddits?.find(
    (subreddit) => subreddit.name === post?.subreddit?.name,
  )?.role;
  const canEdit = isAuthor && !isDeleted;
  const canDelete =
    !isDeleted &&
    (isAuthor ||
      hasSubredditPermission(moderatorRole, SubredditPermissions.POSTS_MANAGE));

  const closeDeleteConfirm = () => {
    if (isDeleteInProgress) return;
    setIsDeleteConfirmOpen(false);
  };

  const handleDelete = async () => {
    setIsDeleteInProgress(true);
    try {
      await Axios.delete(`/api/comments/${comment.id}`);
      setIsDeleted(true);
      setText(DELETED_COMMENT_TEXT);
      setIsEditing(false);
      dispatch(
        addGlobalNotification({ type: "success", message: "Comment deleted." }),
      );
    } catch (e) {
      if (e.response?.status !== 429) {
        dispatch(
          addGlobalNotification({
            type: "error",
            message: "Couldn't delete the comment. Please try again.",
          }),
        );
      }
    } finally {
      setIsDeleteInProgress(false);
      setIsDeleteConfirmOpen(false);
    }
  };

  const startEditing = () => {
    setEditText(text);
    setIsEditing(true);
  };

  const handleSave = async () => {
    setIsSaveInProgress(true);
    try {
      const res = await Axios.patch(`/api/comments/${comment.id}`, {
        text: editText,
      });
      setText(res.data.comment.text);
      setIsEditing(false);
      dispatch(
        addGlobalNotification({ type: "success", message: "Comment updated." }),
      );
    } catch (e) {
      if (e.response?.status !== 429) {
        dispatch(
          addGlobalNotification({
            type: "error",
            message: "Couldn't update the comment. Please try again.",
          }),
        );
      }
    } finally {
      setIsSaveInProgress(false);
    }
  };

  const canSave =
    !isSaveInProgress && editText.trim().length > 0 && editText !== text;

  return (
    <div className=" flex flex-col items-start text-left space-x-1 p-2 ">
      <Avatar comment={comment} />

      {isEditing ? (
        <CommentEditSection
          editText={editText}
          setEditText={setEditText}
          isSaveInProgress={isSaveInProgress}
          canSave={canSave}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <p className="p-1 pl-7 whitespace-pre-wrap break-words">{text}</p>
      )}
      <CommentActionsBar
        comment={comment}
        post={post}
        user={user}
        dispatch={dispatch}
        onEdit={canEdit && !isEditing ? startEditing : undefined}
        onDelete={
          canDelete && !isEditing
            ? () => setIsDeleteConfirmOpen(true)
            : undefined
        }
      />
      <Dialog
        open={isDeleteConfirmOpen}
        onClose={closeDeleteConfirm}
        disableScrollLock
      >
        <DialogTitle>Delete this comment?</DialogTitle>
        <DialogActions>
          <Button onClick={closeDeleteConfirm} disabled={isDeleteInProgress}>
            Cancel
          </Button>
          <Button
            color="error"
            onClick={handleDelete}
            disabled={isDeleteInProgress}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
export default SingleCommentInfoAndActions;
