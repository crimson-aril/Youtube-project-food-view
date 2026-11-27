import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../styles/reels.css";
import ReelFeed from "../../components/ReelFeed";
import API_BASE_URL from "../../api";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/food`, { withCredentials: true })
      .then((response) => {
        console.log(response.data);
        setVideos(response.data.foodItems || []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/user/login", { replace: true });
        } else {
          setLoadError("Could not load food videos. Please try again.");
        }
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  async function likeVideo(item) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/food/like`,
        { foodId: item._id },
        { withCredentials: true },
      );

      if (response.data.like) {
        console.log("Video liked");
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v,
          ),
        );
      } else {
        console.log("Video unliked");
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v,
          ),
        );
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/user/login");
      }
    }
  }

  async function saveVideo(item) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/food/save`,
        { foodId: item._id },
        { withCredentials: true },
      );

      if (response.data.save) {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v,
          ),
        );
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v,
          ),
        );
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/user/login");
      }
    }
  }

  if (loading) {
    return null;
  }

  if (loadError) {
    return (
      <div className="reels-page">
        <div className="empty-state" role="alert">
          <p>{loadError}</p>
        </div>
      </div>
    );
  }

  return (
    <ReelFeed
      items={videos}
      onLike={likeVideo}
      onSave={saveVideo}
      emptyMessage="No videos available."
    />
  );
};

export default Home;
