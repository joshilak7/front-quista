import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Bookmark, Heart, MessageCircle } from "lucide-react";
import axios from "axios";

const Save = () => {
  const [savedReels, setSavedReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likedReels, setLikedReels] = useState({});
  const [savedReelState, setSavedReelState] = useState({});

  useEffect(() => {
    async function fetchSavedReels() {
      try {
        const res = await axios.get(
          "https://backnd-quita.onrender.com/api/save",
          {
            withCredentials: true,
          },
        );

        const items = res.data.fooditem || [];
        setSavedReels(items);

        const likes = {};
        const saves = {};

        items.forEach((item) => {
          const id = item.food?._id || item._id;
          likes[id] = item.food?.isLiked || false;
          saves[id] = item.food?.isSaved || true;
        });

        setLikedReels(likes);
        setSavedReelState(saves);
      } catch (err) {
        console.log(err);
        setError("Unable to load saved reels.");
      } finally {
        setLoading(false);
      }
    }

    fetchSavedReels();
  }, []);

  async function like(reel) {
    const reelId = reel.food?._id || reel._id;
    try {
      await axios.post(
        "https://backnd-quita.onrender.com/api/like",
        { food: reelId },
        { withCredentials: true },
      );

      const isLiked = likedReels[reelId];
      setLikedReels((prev) => ({
        ...prev,
        [reelId]: !isLiked,
      }));

      setSavedReels((prev) =>
        prev.map((item) => {
          const id = item.food?._id || item._id;
          if (id !== reelId) return item;
          return {
            ...item,
            food: {
              ...item.food,
              likecount: isLiked
                ? (item.food.likecount || 0) - 1
                : (item.food.likecount || 0) + 1,
            },
          };
        }),
      );
    } catch (err) {
      console.log(err);
    }
  }

  async function save(reel) {
    const reelId = reel.food?._id || reel._id;
    try {
      await axios.post(
        "https://backnd-quita.onrender.com/api/save",
        { food: reelId },
        { withCredentials: true },
      );

      const isSaved = savedReelState[reelId];
      setSavedReelState((prev) => ({
        ...prev,
        [reelId]: !isSaved,
      }));

      if (isSaved) {
        setSavedReels((prev) =>
          prev.filter((item) => {
            const id = item.food?._id || item._id;
            return id !== reelId;
          }),
        );
      } else {
        setSavedReels((prev) =>
          prev.map((item) => {
            const id = item.food?._id || item._id;
            if (id !== reelId) return item;
            return {
              ...item,
              food: {
                ...item.food,
                savecount: (item.food.savecount || 0) + 1,
              },
            };
          }),
        );
      }
    } catch (err) {
      console.log(err);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">
            Loading saved reels...
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">Please wait</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white gap-4 px-4 sm:px-6 text-center">
        <p className="text-sm sm:text-base">{error}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-3 sm:px-4 py-2 text-black text-sm sm:text-base"
        >
          <ArrowLeft size={16} /> Back to Reels
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black"
          >
            <ArrowLeft size={16} /> Home
          </Link>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white">
            <Bookmark size={18} /> Saved Reels
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedReels.map((reel) => {
            const reelId = reel.food?._id || reel._id;
            const isLiked = likedReels[reelId];
            const isSaved = savedReelState[reelId];

            return (
              <div
                key={reelId}
                className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950"
              >
                <video
                  src={reel.food.video}
                  controls
                  className="h-72 w-full object-cover"
                />
                <div className="p-4 space-y-4 text-white">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <Link
                        to={`/profile/${reel.food.admin}`}
                        className="font-semibold hover:underline"
                      >
                        {reel.food.adminname}
                      </Link>
                      <p className="text-sm text-gray-300">
                        @{reel.food.adminname}
                      </p>
                      <h2 className="font-semibold">{reel.food.description}</h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <span>{reel.food.likecount} likes</span>
                    <span>{reel.food.commentcount} comments</span>
                    <span>{reel.food.savecount} saves</span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => like(reel)}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-white/20"
                    >
                      <Heart
                        size={18}
                        className={isLiked ? "fill-red-500 text-red-500" : ""}
                      />
                      {isLiked ? "Liked" : "Like"}
                    </button>
                    <button
                      onClick={() => save(reel)}
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-white/20"
                    >
                      <Bookmark
                        size={18}
                        className={
                          isSaved ? "fill-yellow-400 text-yellow-400" : ""
                        }
                      />
                      {isSaved ? "Saved" : "Save"}
                    </button>
                    <button className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-white/20">
                      <MessageCircle size={18} /> Comment
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Save;
