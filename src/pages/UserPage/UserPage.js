import { useParams, useSearchParams } from "react-router";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { addGlobalNotification } from "../../app/slices/appSlice";

import UserPageActivityFeed from "./components/UserPageActivityFeed";
import { useState } from "react";
import Axios from "../../shared/lib/axios";
import EditUserAvatarImageModal from "./components/EditUserAvatarImageModal";
import EditUserPageBackgroundModal from "./components/EditUserPageBackgroundModal";
import NotFound from "../../components/Shared/NotFound";
import LoadError from "../../components/Shared/LoadError";
import usePageResource from "../../hooks/usePageResource";
import ModeratedCommunities from "./components/ModeratedCommunities";
import UserIntroductionSection from "./components/UserIntroductionSection";
import UserPageContentSelectionButtons from "./components/UserPageContentSelectionButtons";
import UserInfoSectionBigScreen from "./components/UserInfoSectionBigScreen";
import UserInfoSectionSmallScreen from "./components/UserInfoSectionSmallScreen";

const UserPage = () => {
  const viewedUserUsername = useParams().username;
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.app.user);
  const [searchParams, setSearchParams] = useSearchParams();

  const currentlySelectedContent =
    searchParams.get("contentType") || "overview";

  const [viewedUserDetails, setViewedUserDetails] = useState({});
  const [introductionDraft, setIntroductionDraft] = useState("");
  const [isVisibleEditIntroduction, setIsVisibleEditIntroduction] =
    useState(false);
  const [loading, setLoading] = useState(false);

  const [
    isVisibleEditUserAvatarImageModal,
    setIsVisibleEditUserAvatarImageModal,
  ] = useState(false);

  const { status: loadStatus, retry } = usePageResource(
    "/api/users/" + viewedUserUsername,
    {
      onSuccess: (data) => {
        setViewedUserDetails(data);
        setIntroductionDraft(data.introduction ?? "");
      },
    },
  );

  const handleUpdateIntroduction = async () => {
    setLoading(true);
    try {
      await Axios.patch("/api/loggedInUser", {
        introduction: introductionDraft,
      });
      setViewedUserDetails({
        ...viewedUserDetails,
        introduction: introductionDraft,
      });
      setIsVisibleEditIntroduction(false);
    } catch (e) {
      if (e.response?.status !== 429) {
        dispatch(
          addGlobalNotification({
            type: "error",
            message: "Couldn't update your introduction. Please try again.",
          }),
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const applySavedUserDetails = (changes) =>
    setViewedUserDetails((details) => ({ ...details, ...changes }));

  const isOwnPage = () => user?.username === viewedUserDetails.username;

  const [isVisibleEditBackgroundModal, setIsVisibleEditBackgroundModal] =
    useState(false);

  const openEditUserPageBackgroundModal = () => {
    setIsVisibleEditBackgroundModal(true);
  };

  if (loadStatus === "loading") {
    return null;
  }

  if (loadStatus === "error") {
    return (
      <LoadError
        message={`We couldn't load u/${viewedUserUsername}. Please try again.`}
        onRetry={retry}
      />
    );
  }

  if (loadStatus === "notFound") {
    return (
      <NotFound
        title="User not found"
        message={`u/${viewedUserUsername} doesn't exist or may have been deleted.`}
      />
    );
  }

  return (
    <>
      {isVisibleEditUserAvatarImageModal && (
        <EditUserAvatarImageModal
          isVisible={isVisibleEditUserAvatarImageModal}
          closeForm={() => {
            setIsVisibleEditUserAvatarImageModal(false);
          }}
          onSaved={applySavedUserDetails}
        />
      )}
      {isVisibleEditBackgroundModal && (
        <EditUserPageBackgroundModal
          isVisible={isVisibleEditBackgroundModal}
          closeForm={() => {
            setIsVisibleEditBackgroundModal(false);
          }}
          onSaved={applySavedUserDetails}
          currentImageUrl={viewedUserDetails.profilePageBackgroundImageUrl}
        />
      )}

      <div className="w-full xl:w-[1024px] xl:max-w-full mx-auto  md:px-5 lg:pt-6 max-w-screen-lg min-h-[calc(100dvh-var(--header-height))] bg-white ">
        <UserIntroductionSection
          viewedUserDetails={viewedUserDetails}
          openEditUserPageBackgroundModal={openEditUserPageBackgroundModal}
          isOwnPage={isOwnPage}
          setIsVisibleEditUserAvatarImageModal={
            setIsVisibleEditUserAvatarImageModal
          }
          isVisibleEditUserAvatarImageModal={isVisibleEditUserAvatarImageModal}
          viewedUserUsername={viewedUserUsername}
        />
        <UserInfoSectionSmallScreen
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
        <UserPageContentSelectionButtons
          currentlySelectedContent={currentlySelectedContent}
          searchParams={searchParams}
          setSearchParams={setSearchParams}
        />

        <div className="flex justify-center lg:justify-between w-full mt-4 gap-6">
          <div className="flex-1 min-w-0">
            <UserPageActivityFeed contentType={currentlySelectedContent} />
          </div>
          <div className="hidden lg:block w-[312px] shrink-0">
            <UserInfoSectionBigScreen
              isVisibleEditIntroduction={isVisibleEditIntroduction}
              setIsVisibleEditIntroduction={setIsVisibleEditIntroduction}
              viewedUserDetails={viewedUserDetails}
              introductionDraft={introductionDraft}
              setIntroductionDraft={setIntroductionDraft}
              loading={loading}
              handleUpdateIntroduction={handleUpdateIntroduction}
              user={user}
              viewedUserUsername={viewedUserUsername}
              isOwnPage={isOwnPage}
              openEditUserPageBackgroundModal={openEditUserPageBackgroundModal}
            />
            <ModeratedCommunities
              moderatedSubreddits={viewedUserDetails.moderatedSubreddits}
              className="mt-4"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default UserPage;
