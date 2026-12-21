import { useState } from "react";
import handleSubmitComment from "../../utils/handleSubmitComment";
import TextareaAutosize from "react-textarea-autosize";

const ReplyToCommentSection = ({
  commentId,
  setComment,
  comment,
  setVisible,
  visible,
  subredditId,
  postId,
}) => {
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const canSubmit = !isSubmitting && comment?.trim().length > 0;

  return (
    <>
      <p
        className={`${
          error ? "text-red-600" : "text-green-600"
        } font-medium text-medium`}
      >
        {message && message}
      </p>

      <div className={`mb-5 ${visible ? "block" : "hidden"}`}>
        <TextareaAutosize
          value={comment}
          onChange={(event) => {
            setComment(event.target.value);
          }}
          className="w-full px-5 pt-3 border m-0 min-h-[5rem] "
          maxLength={10000}
        />
        <div className="bg-gray-100 w-full h-10 -mt-1.5 rounded-b-md flex items-center justify-end">
          <button
            onClick={async () => {
              if (!canSubmit) return;
              setIsSubmitting(true);
              const res = await handleSubmitComment(
                false,
                comment,
                subredditId,
                postId,
                commentId,
              );
              setIsSubmitting(false);

              if (res.success) {
                setComment("");
                setError(false);
                setVisible(false);
                setMessage("new comment created");
                setTimeout(() => {
                  setMessage(null);
                }, 3000);
              } else {
                setError(true);
                setMessage("Could not send your reply. Please try again.");
              }
            }}
            disabled={!canSubmit}
            className={`${
              canSubmit
                ? ""
                : "bg-gray-300 text-gray-400 hover:bg-gray-300 cursor-default"
            } join-btn mr-5 `}
          >
            {isSubmitting ? "Sending..." : "Send reply"}
          </button>
        </div>
      </div>
    </>
  );
};

export default ReplyToCommentSection;
