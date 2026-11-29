import UserAvatarImg from "../../../components/Users/UserAvatarImg";
import { ImageOutlined } from "@mui/icons-material";
import getProfilePageBgImageUrl from "../utils/getProfilePageBgImageUrl";

const UserIntroductionSection = ({
  viewedUserDetails,
  openEditUserPageBackgroundModal,
  isOwnPage,
  setIsVisibleEditUserAvatarImageModal,
  isVisibleEditUserAvatarImageModal,
  viewedUserUsername,
}) => {
  return (
    <div>
      <div
        className="relative lg:hidden"
        style={{
          height: "100px",
          width: "100%",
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
      <div className="flex justify-between pr-4">
        <div className="flex flex-col lg:flex-row  lg:pb-6 bg-white pl-4">
          <span className="relative flex mr-4">
            <div className="rounded-full h-20 w-20 overflow-hidden border-4 border-white lg:translate-y-0 -translate-y-5">
              <UserAvatarImg
                url={viewedUserDetails.avatarImageUrl}
                size={"auto"}
              />
            </div>

            {isOwnPage() && (
              <div
                onClick={() => {
                  if (isOwnPage()) {
                    setIsVisibleEditUserAvatarImageModal(
                      !isVisibleEditUserAvatarImageModal,
                    );
                  }
                }}
                className={`absolute right-0 bottom-5 lg:right-0 lg:bottom-0 ${isOwnPage() ? "cursor-pointer" : ""} p-1.5 bg-gray-200 rounded-full h-min flex items-center justify-center`}
              >
                <ImageOutlined style={{ height: "20px" }} />
              </div>
            )}
          </span>
          <div className="flex flex-col justify-center lg:translate-y-0 -translate-y-5">
            <h1 className="text-xl font-bold">{viewedUserUsername}</h1>
            <h2 className="font-bold text-neutral-500 text-sm">
              u/{viewedUserUsername}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};
export default UserIntroductionSection;
