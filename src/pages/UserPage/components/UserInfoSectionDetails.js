import moment from "moment";

const UserInfoSectionDetails = ({ viewedUserDetails }) => {
  return (
    <div className="flex justify-between ">
      <div className="w-full">
        <div>
          <p className="font-semibold text-[15px]">{viewedUserDetails.karma}</p>{" "}
          <p className="text-[13px] text-gray-700 translate-y-[-3px] font-light">
            Karma
          </p>
        </div>

        <div>
          <p className="font-semibold text-[15px]">
            {moment
              .duration(moment().diff(viewedUserDetails.createdAt))
              .humanize()}
          </p>{" "}
          <p className="text-[13px] text-gray-700 translate-y-[-3px] font-light">
            Reddit Age
          </p>
        </div>
      </div>
      <div className="w-full">
        <div>
          <p className="font-semibold text-[15px]">
            {viewedUserDetails.contributionsCount}
          </p>{" "}
          <p className="text-[13px] text-gray-700 translate-y-[-3px] font-light">
            Contributions
          </p>
        </div>

        <div>
          <p className="font-semibold text-[15px]">
            {viewedUserDetails.subredditsJoinedCount}
          </p>{" "}
          <p className="text-[13px] text-gray-700 translate-y-[-3px] font-light">
            Subreddits joined
          </p>
        </div>
      </div>
    </div>
  );
};
export default UserInfoSectionDetails;
