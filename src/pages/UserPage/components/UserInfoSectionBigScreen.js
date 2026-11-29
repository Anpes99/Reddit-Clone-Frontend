import { ImageOutlined } from "@mui/icons-material";
import getProfilePageBgImageUrl from "../utils/getProfilePageBgImageUrl";
import UserIntroductionAndEditSection from "./UserIntroductionAndEditSection";
import UserInfoSectionDetails from "./UserInfoSectionDetails";

const UserInfoSectionBigScreen = ({
  isVisibleEditIntroduction,
  setIsVisibleEditIntroduction,
  viewedUserDetails,
  introductionDraft,
  setIntroductionDraft,
  loading,
  handleUpdateIntroduction,
  user,
  viewedUserUsername,
  isOwnPage,
  openEditUserPageBackgroundModal,
}) => {
  return (
    <div
      className=" bg-white rounded-t-sm relative  border-gray-300 rounded-t-xl overflow-hidden bg-[#f6f8f9]"
      style={{ maxWidth: "300px" }}
    >
      <div
        className="relative"
        style={{
          height: "100px",
          width: "300px",
          backgroundImage: `url(${getProfilePageBgImageUrl(viewedUserDetails, viewedUserUsername)})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {isOwnPage() && (
          <button
            className="absolute bottom-0 right-0"
            onClick={() => openEditUserPageBackgroundModal()}
          >
            <ImageOutlined className=" bg-gray-200 border border-gray-500" />
          </button>
        )}
      </div>

      <div className="p-4 w-full">
        <div className="mb-4 font-bold">{viewedUserUsername}</div>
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
        <UserInfoSectionDetails viewedUserDetails={viewedUserDetails} />
      </div>
    </div>
  );
};
export default UserInfoSectionBigScreen;
