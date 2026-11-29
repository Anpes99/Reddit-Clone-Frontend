import { EditSharp } from "@mui/icons-material";
import { TextareaAutosize, useMediaQuery } from "@mui/material";

const UserIntroductionAndEditSection = ({
  isVisibleEditIntroduction,
  setIsVisibleEditIntroduction,
  viewedUserDetails,
  introductionDraft,
  setIntroductionDraft,
  loading,
  handleUpdateIntroduction,
  user,
  viewedUserUsername,
}) => {
  const isSmallScreen = useMediaQuery("(max-width: 1024px)");

  return (
    <div className="text-sm  flex flex-col mb-4 text-gray-700 border-b break-words">
      {!isVisibleEditIntroduction && viewedUserDetails.introduction}
      {isVisibleEditIntroduction && (
        <TextareaAutosize
          maxLength={500}
          key={`text-area-${String(isSmallScreen)}`}
          onChange={(e) => {
            setIntroductionDraft(e.target.value);
          }}
          value={introductionDraft}
          className="p-1 w-full border border-gray-600 max-h-[500px]"
          minRows={5}
          maxRows={20}
        />
      )}

      <div
        className={`py-2 flex ${isVisibleEditIntroduction ? "justify-between" : "justify-end"}`}
      >
        {isVisibleEditIntroduction && (
          <button
            disabled={loading}
            onClick={() => handleUpdateIntroduction()}
            className="btn2 hover:bg-blue-500 disabled:bg-gray-300"
          >
            Update description
          </button>
        )}
        {user?.username === viewedUserUsername && (
          <EditSharp
            onClick={() => {
              setIsVisibleEditIntroduction(!isVisibleEditIntroduction);
            }}
            className="cursor-pointer self-end"
          />
        )}
      </div>
    </div>
  );
};
export default UserIntroductionAndEditSection;
