import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import "../../styles/create-food.css";
import { useNavigate } from "react-router-dom";
import BackButton from "../../components/BackButton";
import FormField, {
  formControlClassName,
  primaryButtonClassName,
} from "../../components/FormField";
import API_BASE_URL from "../../api";

const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const navigate = useNavigate();

  const videoURL = useMemo(() => {
    if (!videoFile) return "";
    return URL.createObjectURL(videoFile);
  }, [videoFile]);

  useEffect(() => {
    return () => {
      if (videoURL) {
        URL.revokeObjectURL(videoURL);
      }
    };
  }, [videoURL]);

  // Prevent browser from opening/playing dropped files anywhere on the page
  useEffect(() => {
    const preventWindowDrop = (e) => {
      e.preventDefault();
    };
    window.addEventListener("dragover", preventWindowDrop);
    window.addEventListener("drop", preventWindowDrop);
    return () => {
      window.removeEventListener("dragover", preventWindowDrop);
      window.removeEventListener("drop", preventWindowDrop);
    };
  }, []);

  const handleSelectedFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setFileError("Please select a valid video file.");
      return;
    }
    setFileError("");
    setVideoFile(file);
  };

  const onFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setVideoFile(null);
      setFileError("");
      return;
    }
    handleSelectedFile(file);
  };

  const onDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    handleSelectedFile(file);
  };

  const openFileDialog = () => fileInputRef.current?.click();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFileError("");

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("mama", videoFile);

      const response = await axios.post(
        `${API_BASE_URL}/api/food`,
        formData,
        {
          withCredentials: true,
        },
      );

      console.log(response.data);
      navigate("/");
    } catch (err) {
      setFileError(
        err.response?.data?.message ||
          "Upload failed. Make sure you are logged in as a Food Partner.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isDisabled = useMemo(
    () => !name.trim() || !videoFile || submitting,
    [name, videoFile, submitting],
  );

  return (
    <main className="flex min-h-dvh w-full items-center justify-center bg-background px-4 pt-6 pb-24">
      <div className="mx-auto flex w-full max-w-[720px] flex-col gap-5 rounded-card border border-line bg-panel p-6 shadow-card transition-colors duration-200">
        <div className="mb-3">
          <BackButton onClick={handleBack} />
        </div>

        <header className="grid gap-2">
          <h1 className="text-[1.35rem] font-bold md:text-[1.6rem]">Create Food</h1>
          <p className="text-[0.95rem] text-muted-ink">
            Upload a short video, give it a name, and add a description.
          </p>
        </header>

        <form className="grid gap-5 lg:gap-6" onSubmit={onSubmit}>
          <FormField id="foodVideo" label="Food Video" labelClassName="font-bold">
            <input
              id="foodVideo"
              ref={fileInputRef}
              className="file-input-hidden"
              type="file"
              accept="video/*"
              onChange={onFileChange}
            />

            <div
              className={`file-dropzone ${isDragging ? "is-dragging" : ""}`}
              role="button"
              tabIndex={0}
              onClick={openFileDialog}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openFileDialog();
                }
              }}
              onDragEnter={onDragEnter}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
            >
              <div className="grid place-items-center gap-3 text-center text-muted-ink">
                <svg
                  className="text-brand"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10.8 3.2a1 1 0 0 1 .4-.08h1.6a1 1 0 0 1 1 1v1.6h1.6a1 1 0 0 1 1 1v1.6h1.6a1 1 0 0 1 1 1v7.2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6.4a1 1 0 0 1 1-1h1.6V3.2a1 1 0 0 1 1-1h1.6a1 1 0 0 1 .6.2z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M9 12.75v-1.5c0-.62.67-1 1.2-.68l4.24 2.45c.53.3.53 1.05 0 1.35L10.2 16.82c-.53.31-1.2-.06-1.2-.68v-1.5"
                    fill="currentColor"
                  />
                </svg>
                <div className="text-ink">
                  <strong>Tap to upload</strong> or drag and drop
                </div>
                <div className="text-[0.8rem]">MP4, WebM, MOV • Up to ~100MB</div>
              </div>
            </div>

            {fileError && (
              <p className="mt-2 text-[0.85rem] text-alert" role="alert">
                {fileError}
              </p>
            )}

            {videoFile && (
              <div className="mt-3 flex w-full flex-wrap items-center gap-3 rounded-control border border-line bg-panel-alt px-3 py-2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M9 12.75v-1.5c0-.62.67-1 1.2-.68l4.24 2.45c.53.3.53 1.05 0 1.35L10.2 16.82c-.53.31-1.2-.06-1.2-.68v-1.5" />
                </svg>
                <span className="overflow-hidden text-ellipsis whitespace-nowrap font-semibold">
                  {videoFile.name}
                </span>
                <span className="ml-auto text-[0.85rem] text-muted-ink">
                  {(videoFile.size / 1024 / 1024).toFixed(1)} MB
                </span>
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    className="cursor-pointer rounded-full border border-transparent bg-transparent px-2.5 py-1.5 font-bold tracking-[0.2px] text-brand transition-colors hover:bg-brand/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    onClick={openFileDialog}
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    className="cursor-pointer rounded-full border border-transparent bg-transparent px-2.5 py-1.5 font-bold tracking-[0.2px] text-alert transition-colors hover:bg-alert/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alert"
                    onClick={() => {
                      setVideoFile(null);
                      setFileError("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </FormField>

          {videoURL && (
            <div className="grid w-full place-items-center overflow-hidden rounded-control border border-dashed border-line bg-panel-alt">
              <video
                className="block h-full w-full bg-black object-contain"
                src={videoURL}
                controls
                playsInline
                preload="metadata"
              />
            </div>
          )}

          <FormField id="foodName" label="Name" labelClassName="font-bold">
            <input
              id="foodName"
              type="text"
              className={formControlClassName}
              placeholder="e.g., Spicy Paneer Wrap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </FormField>

          <FormField id="foodDesc" label="Description" labelClassName="font-bold">
            <textarea
              id="foodDesc"
              className={`${formControlClassName} min-h-24 resize-y`}
              rows={4}
              placeholder="Write a short description: ingredients, taste, spice level, etc."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </FormField>

          <div className="flex gap-3">
            <button className={primaryButtonClassName} type="submit" disabled={isDisabled}>
              {submitting ? "Uploading..." : "Save Food"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default CreateFood;
