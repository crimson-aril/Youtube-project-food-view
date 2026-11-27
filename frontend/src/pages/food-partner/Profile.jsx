import { useState, useEffect, useMemo } from "react";
import "../../styles/reels.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Style, Avatar } from "@dicebear/core";
import avataaarsDefinition from "@dicebear/styles/avataaars.json";
import ReelFeed from "../../components/ReelFeed";
import BackButton from "../../components/BackButton";
import API_BASE_URL from "../../api";

const avatarStyle = new Style(avataaarsDefinition);

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems || []);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/user/login", { replace: true });
        }
      });
  }, [id, navigate]);

  // Single deterministic human-illustrated avatar tied strictly to this profile's ID
  const avatarUri = useMemo(() => {
    const seed = id || profile?._id;
    if (!seed) return "";
    const avatar = new Avatar(avatarStyle, {
      seed,
      size: 128,
    });
    return avatar.toDataUri
      ? avatar.toDataUri()
      : `data:image/svg+xml;utf8,${encodeURIComponent(avatar.toString())}`;
  }, [id, profile?._id]);

  // Reorder videos so the clicked video opens first, followed by the rest of this profile's videos
  const orderedFeedVideos = useMemo(() => {
    if (selectedIndex === null || videos.length === 0) return [];
    return [...videos.slice(selectedIndex), ...videos.slice(0, selectedIndex)];
  }, [videos, selectedIndex]);

  const likeVideo = async (item) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/food/like`,
        { foodId: item._id },
        { withCredentials: true },
      );

      if (response.data.like) {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id
              ? { ...v, likeCount: (v.likeCount ?? 0) + 1 }
              : v,
          ),
        );
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id
              ? { ...v, likeCount: Math.max(0, (v.likeCount ?? 1) - 1) }
              : v,
          ),
        );
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/user/login");
      }
    }
  };

  const saveVideo = async (item) => {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/food/save`,
        { foodId: item._id },
        { withCredentials: true },
      );

      if (response.data.save) {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id
              ? { ...v, savesCount: (v.savesCount ?? 0) + 1 }
              : v,
          ),
        );
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id
              ? { ...v, savesCount: Math.max(0, (v.savesCount ?? 1) - 1) }
              : v,
          ),
        );
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/user/login");
      }
    }
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (selectedIndex !== null) {
    return (
      <div className="relative">
        <BackButton onClick={() => setSelectedIndex(null)} variant="overlay">
          Back to Profile
        </BackButton>

        <ReelFeed
          items={orderedFeedVideos}
          onLike={likeVideo}
          onSave={saveVideo}
          emptyMessage="No videos available."
        />
      </div>
    );
  }

  return (
    <main className="mx-auto flex max-w-[1100px] flex-col gap-6 px-6 pt-6 pb-8">
      <section className="flex flex-col gap-6 rounded-card border border-line bg-panel p-6 shadow-soft transition-colors duration-200">
        <div className="mb-3">
          <BackButton onClick={handleBack} />
        </div>

        <div className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-6 min-[421px]:grid-cols-[96px_minmax(0,1fr)] min-[901px]:grid-cols-[120px_minmax(0,1fr)]">
          {avatarUri && (
            <img
              className="size-[72px] rounded-full border-2 border-line bg-panel-alt object-cover min-[421px]:size-24 min-[901px]:size-[120px]"
              src={avatarUri}
              alt={profile?.name ? `${profile.name} avatar` : "Partner avatar"}
            />
          )}

          <div className="grid gap-3">
            <h1
              className="inline-flex w-fit items-center rounded-xl border border-line bg-panel-alt px-3.5 py-2.5 text-xl font-bold text-ink shadow-soft"
              title="Business name"
            >
              {profile?.name}
            </h1>
            <p
              className="inline-flex w-fit items-center rounded-xl border border-line bg-panel-alt px-3.5 py-2.5 text-[1.05rem] text-muted-ink shadow-soft"
              title="Address"
            >
              {profile?.address}
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-2 gap-6 border-t border-dashed border-line pt-6 max-[420px]:gap-4"
          role="list"
          aria-label="Stats"
        >
          <div className="grid justify-items-center gap-2" role="listitem">
            <span className="text-[1.15rem] text-muted-ink max-[420px]:text-base">total meals</span>
            <span className="text-[2rem] font-extrabold max-[420px]:text-2xl">
              {profile?.totalMeals ?? videos.length}
            </span>
          </div>
          <div className="grid justify-items-center gap-2" role="listitem">
            <span className="text-[1.15rem] text-muted-ink max-[420px]:text-base">customer served</span>
            <span className="text-[2rem] font-extrabold max-[420px]:text-2xl">
              {profile?.customersServed ?? 0}
            </span>
          </div>
        </div>
      </section>

      <hr className="h-px border-0 bg-line" />

      <section className="grid grid-cols-3" aria-label="Videos">
        {videos.map((v, index) => (
          <div
            key={v._id || v.id}
            className="aspect-[3/4] cursor-pointer border-0"
            role="button"
            tabIndex={0}
            onClick={() => setSelectedIndex(index)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedIndex(index);
              }
            }}
          >
            <video
              className="grid h-full w-full place-items-center bg-panel text-2xl text-muted-ink object-cover"
              src={v.video}
              muted
              playsInline
              preload="metadata"
            />
          </div>
        ))}
      </section>
    </main>
  );
};

export default Profile;
