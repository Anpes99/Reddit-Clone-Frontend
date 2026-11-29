import { SearchIcon } from "@heroicons/react/outline";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import _ from "lodash";
import Axios from "../../../shared/lib/axios";

const HeaderSearchBar = () => {
  const navigate = useNavigate();

  const [searchResults, setSearchResults] = useState([]);
  const [searchSuggestionsOpen, setSearchSuggestionsOpen] = useState(false);
  const searchContainerRef = useRef(null);

  useEffect(() => {
    if (!searchSuggestionsOpen) return;
    const handlePointerDown = (e) => {
      if (!searchContainerRef.current?.contains(e.target)) {
        setSearchSuggestionsOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [searchSuggestionsOpen]);

  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("searchquery");
  const [searchWord, setSearchWord] = useState(searchQuery || "");

  const handleSearchWordChange = (e) => {
    setSearchWord(e.target.value);
    setSearchSuggestionsOpen(true);
    debouncedSearch(e.target.value);
  };

  const debouncedSearch = _.debounce(async (word) => {
    if (!word) {
      setSearchResults([]);
      return;
    }

    const response = await Axios.post(
      "/api/search/suggestions",
      { searchWord: word },
      {},
    );
    setSearchResults(response.data.result);
  }, 200);

  return (
    <div
      ref={searchContainerRef}
      className="w-full sm:w-auto flex flex-col border rounded-sm relative bg-gray-100 basis-full flex-shrink min-w-0"
    >
      <SearchIcon className="hidden sm:inline-block pl-4 h-7 top-1/2 translate-y-[-50%] text-gray-400 absolute" />
      <input
        value={searchWord}
        onChange={handleSearchWordChange}
        onFocus={() => setSearchSuggestionsOpen(true)}
        className="flex flex-grow bg-gray-200 p-2 text-gray-700 placeholder:text-gray-500 sm:pl-20 hover:bg-white focus:bg-white min-w-0"
        placeholder="Search Reddit"
        type="text"
        maxLength={500}
        onKeyDown={(e) => {
          if (e.key === "Enter" && searchWord.length) {
            setSearchResults([]);
            navigate(
              `/search?type=posts&sort=TOP&searchquery=${encodeURIComponent(searchWord)}`,
            );
          }
        }}
      />
      {searchSuggestionsOpen && !!searchResults.length && (
        <>
          <div className="p-2 bg-white border-t border-gray-200 absolute w-full top-full">
            <div className="text-sm text-gray-500">Search suggestions:</div>
            <ul className="mt-1 space-y-1">
              {searchResults.map((searchResult) => (
                <li key={"search-suggestion-" + searchResult.name}>
                  <Link
                    onClick={() => setSearchSuggestionsOpen(false)}
                    to={`/r/${searchResult.name}`}
                    className="hover:underline"
                  >
                    {searchResult.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default HeaderSearchBar;
