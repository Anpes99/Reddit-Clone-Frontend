import { useState } from "react";
import { ArrowSmUpIcon } from "@heroicons/react/outline";
import { ArrowSmDownIcon } from "@heroicons/react/outline";
import ModeratedCommunities from "./ModeratedCommunities";
import UserIntroductionAndEditSection from "./UserIntroductionAndEditSection";
import UserInfoSectionDetails from "./UserInfoSectionDetails";

const UserInfoSectionSmallScreen = ({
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
  const [dropDownExpanded, setDropDownExpanded] = useState(false);
  return (
    <div className="lg:hidden px-4">
      <UserIntroductionAndEditSection
        isVisibleEditIntroduction={isVisibleEditIntroduction}
        setIsVisibleEditIntroduction={setIsVisibleEditIntroduction}
        viewedUserDetails={viewedUserDetails}
        introductionDraft={introductionDraft}
        setIntroductionDraft={setIntroductionDraft}
        loading={loading}
        handleUpdateIntroduction={handleUpdateIntroduction}
        user={user}
        viewedUserUsername={viewedUserUsername}
      />
      <div
        className="w-full bg-[#f6f8f9] rounded-3xl mb-4  overflow-hidden transition-all duration-200"
        style={{
          height: dropDownExpanded ? "170px" : "50px",
        }}
      >
        <div
          onClick={() => setDropDownExpanded((prev) => !prev)}
          className="flex items-center h-[50px] px-4 font-bold text-lg justify-between  cursor-pointer"
        >
          <p>About</p>
          {dropDownExpanded ? (
            <ArrowSmUpIcon className="h-7" />
          ) : (
            <ArrowSmDownIcon className="h-7" />
          )}
        </div>
        <div
          className="px-4 pt-2 transition-opacity duration-300"
          style={{
            opacity: dropDownExpanded ? 1 : 0,
            pointerEvents: dropDownExpanded ? "auto" : "none",
          }}
        >
          <div className="py-2">
            <UserInfoSectionDetails viewedUserDetails={viewedUserDetails} />
          </div>
        </div>
      </div>
      <ModeratedCommunities
        moderatedSubreddits={viewedUserDetails.moderatedSubreddits}
        collapsible
        className="mb-4"
      />
    </div>
  );
};
export default UserInfoSectionSmallScreen;
