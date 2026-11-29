const UserPageContentSelectionButtons = ({
  currentlySelectedContent,
  searchParams,
  setSearchParams,
}) => {
  return (
    <div className="flex ">
      <button
        onClick={() => {
          setSearchParams({ contentType: "overview" });
        }}
        className={`${currentlySelectedContent === "overview" ? "bg-gray-300" : ""} pl-4 pr-4 py-2  rounded-3xl font-semibold mr-4 hover:underline`}
      >
        Overview
      </button>
      <button
        onClick={() => {
          setSearchParams({
            contentType: "posts",
            sort: searchParams.get("sort") || "new",
          });
        }}
        className={`${currentlySelectedContent === "posts" ? "bg-gray-300" : ""} pl-4 pr-4 py-2 rounded-3xl font-semibold mr-4 hover:underline`}
      >
        Posts
      </button>
      <button
        onClick={() => {
          setSearchParams({
            contentType: "comments",
            sort: searchParams.get("sort") || "new",
          });
        }}
        className={`${currentlySelectedContent === "comments" ? "bg-gray-300" : ""} pl-4 pr-4 py-2  rounded-3xl font-semibold hover:underline `}
      >
        Comments
      </button>
    </div>
  );
};
export default UserPageContentSelectionButtons;
