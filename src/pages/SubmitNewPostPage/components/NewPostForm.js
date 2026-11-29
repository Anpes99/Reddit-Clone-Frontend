import { useState } from "react";
import { useAppSelector } from "../../../app/hooks";
import { useNavigate, useParams } from "react-router";
import { TextareaAutosize } from "@mui/material";
import { useDropzone } from "react-dropzone";
import Axios from "../../../shared/lib/axios";
import { uploadImageToS3 } from "../../../shared/utils/utils";

const NewPostForm = () => {
  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [currentWindow, setCurrentWindow] = useState(1);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const subredditName = useParams().subredditName;
  const user = useAppSelector((state) => state.app.user);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const selectImage = (file) => {
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    setImageFile(file);
    setImagePreviewUrl(file ? URL.createObjectURL(file) : null);
  };

  const { getRootProps, getInputProps, isDragReject } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDropAccepted: ([file]) => selectImage(file),
  });
  const handleSubmit = async () => {
    setLoading(true);

    const newPost = {
      text,
      title,
      subredditName,
    };

    try {
      if (imageFile) {
        newPost.imageUrl = await uploadImageToS3(imageFile);
      }

      const response = await Axios.post("/api/posts", newPost);
      if (response.status === 201) {
        setMessage("New Post Created");
        setText("");
        setTitle("");
        selectImage(null);
        setTimeout(() => {
          setMessage(null);
          setError(null);
          navigate("/");
        }, 2000);
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
      setError(true);
      setMessage("Failed to submit post");
      setTimeout(() => {
        setMessage(null);
        setError(null);
      }, 10000);
    }
  };

  const submitDisabled = loading || text === "" || title === "";

  return (
    <div className="flex flex-col space-y-3 bg-white min-h-[30rem] rounded-lg ">
      <div className="min-h-[20rem] flex flex-col ">
        {" "}
        <div role="tablist" className="bg-white h-10 w-full flex rounded-t-lg">
          <button
            role="tab"
            onClick={() => setCurrentWindow(1)}
            className={`flex-grow ${
              currentWindow === 1
                ? "border-b-blue-500 text-blue-500   border-b-2"
                : ""
            } border  font-bold text-gray-400 items-center flex justify-center rounded-tl-lg`}
          >
            Post
          </button>
          <button
            role="tab"
            onClick={() => setCurrentWindow(2)}
            className={`flex-grow ${
              currentWindow === 2
                ? "border-b-blue-500 text-blue-500 border-b-2 "
                : ""
            } border  text-center font-bold text-gray-400 items-center flex justify-center rounded-tr-lg`}
          >
            Image
          </button>
        </div>
        {currentWindow === 1 && (
          <div className=" p-1">
            <input
              placeholder="Title"
              type="text"
              className="mb-2 mt-0.5 p-1.5 pl-3 border w-full"
              onChange={(event) => setTitle(event.target.value)}
              value={title}
              id="newPostTitle"
              maxLength={300}
            />

            <TextareaAutosize
              placeholder="Text"
              value={text}
              disabled={user ? false : true}
              onChange={(event) => {
                setText(event.target.value);
              }}
              className="w-full pl-3 pt-1.5 border m-0 min-h-[10rem]"
              maxLength={40000}
            />
          </div>
        )}
        {
          <div
            className={`p-1 ${currentWindow === 2 ? "" : "hidden"} md:min-w-[435px]`}
          >
            {imageFile ? (
              <div className="relative border p-2">
                <div
                  role="img"
                  aria-label="Selected image preview"
                  className="h-80 bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${imagePreviewUrl})` }}
                />
                <button
                  type="button"
                  onClick={() => selectImage(null)}
                  className="absolute top-3 right-3 px-3 py-1 rounded-2xl bg-white border font-semibold text-gray-600"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div
                {...getRootProps({
                  className: `min-h-[15rem] flex items-center justify-center border-2 border-dashed cursor-pointer font-medium ${
                    isDragReject
                      ? "border-red-600 bg-[#DAA] text-red-600"
                      : "border-gray-300 text-gray-500"
                  }`,
                })}
              >
                <input {...getInputProps()} aria-label="Upload image" />
                {isDragReject
                  ? "Image files only"
                  : "Drag and drop images or click to upload"}
              </div>
            )}
          </div>
        }
        <p
          className={`m-1 ${
            error ? "text-red-600" : "text-green-600"
          } font-medium text-medium`}
        >
          {message}
        </p>
      </div>
      <div className="px-1 pb-5 pt-3 flex justify-end border-t ">
        <button
          id="newPostSubmit"
          disabled={submitDisabled}
          onClick={user ? () => handleSubmit() : null}
          className={`py-2 px-6 rounded-2xl font-semibold bg-blue-500 text-white  ${
            submitDisabled ? "bg-gray-300 text-gray-200" : ""
          }`}
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default NewPostForm;
