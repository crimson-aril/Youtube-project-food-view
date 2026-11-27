import { useEffect, useState } from "react";
import "../../styles/reels.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ReelFeed from "../../components/ReelFeed";
import API_BASE_URL from "../../api";

const Saved = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/food/save`, { withCredentials: true })
      .then((response) => {
        const savedFoods = (response.data.savedFoods || [])
          .filter((item) => item.food)
          .map((item) => ({
            _id: item.food._id,
            video: item.food.video,
            description: item.food.description,
            likeCount: item.food.likeCount,
            savesCount: item.food.savesCount,
            commentsCount: item.food.commentsCount,
            foodPartner: item.food.foodPartner,
          }));
        setVideos(savedFoods);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/user/login");
          return;
        }
        setLoadError("Could not load saved videos. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const removeSaved = async (item) => {
    try {
      await axios.post(
        `${API_BASE_URL}/api/food/save`,
        { foodId: item._id },
        { withCredentials: true },
      );
      setVideos((prev) => prev.filter((v) => v._id !== item._id));
    } catch {
      // noop
    }
  };

  if (loading || loadError) {
    return (
      <div className="reels-page">
        <div className="empty-state" role={loadError ? "alert" : "status"}>
          <p>{loadError || "Loading saved videos..."}</p>
        </div>
      </div>
    );
  }

  return (
    <ReelFeed
      items={videos}
      onSave={removeSaved}
      emptyMessage="No saved videos yet."
    />
  );
};

export default Saved;
