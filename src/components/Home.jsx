import { Bookmark, Heart, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [reels, setReels] = useState([]);
  const [likedReels, setLikedReels] = useState({});
  const [savedReels, setSavedReels] = useState({});

  useEffect(() => {
    getReels();
  }, []);

  async function getReels() {
    try {
      const res = await axios.get("https://backnd-quita.onrender.com/food", {
        withCredentials: true,
      });

      setReels(res.data.finditem);
      const likes = {};

      res.data.finditem.forEach((item) => {
        likes[item._id] = item.isLiked;
      });

      setLikedReels(likes);
    } catch (err) {
      console.log(err);
    }
  }
  async function deleteItem(id) {
    try {
      const res = await axios.delete(
        "https://backnd-quita.onrender.com/api/delete",
        {
          data: {
            food: id,
          },
          withCredentials: true,
        },
      );

      console.log(res.data);

      setReels((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.log(err);
    }
  }
  async function like(reel) {
    try {
      const res = await axios.post(
        "https://backnd-quita.onrender.com/api/like",
        {
          food: reel._id,
        },
        {
          withCredentials: true,
        },
      );
      console.log(res);

      const isLiked = likedReels[reel._id];

      setLikedReels((prev) => ({
        ...prev,
        [reel._id]: !isLiked,
      }));

      setReels((prev) =>
        prev.map((item) =>
          item._id === reel._id
            ? {
                ...item,
                likecount: isLiked ? item.likecount - 1 : item.likecount + 1,
              }
            : item,
        ),
      );
    } catch (err) {
      console.log(err);
    }
  }

  async function save(reel) {
    try {
      await axios.post(
        "https://backnd-quita.onrender.com/api/save",
        {
          food: reel._id,
        },
        {
          withCredentials: true,
        },
      );

      const isSaved = savedReels[reel._id];

      setSavedReels((prev) => ({
        ...prev,
        [reel._id]: !isSaved,
      }));
    } catch (err) {
      console.log(err);
    }
  }

  if (reels.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        No Reels
      </div>
    );
  }

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory bg-black">
      <div className="fixed left-4 top-4 z-20">
        <Link
          to="/saved"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
        >
          <Bookmark size={16} /> Saved
        </Link>
      </div>
      {reels.map((reel) => (
        <div key={reel._id} className="relative h-screen snap-start">
          <video
            src={reel.video}
            autoPlay
            muted
            loop
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/20"></div>

          <div className="absolute right-4 bottom-28 flex flex-col items-center gap-6 text-white">
            <button
              onClick={() => like(reel)}
              className="flex flex-col items-center text-white"
            >
              <Heart
                size={30}
                className={
                  likedReels[reel._id] ? "fill-red-500 text-red-500" : ""
                }
              />

              <span>{reel.likecount}</span>
            </button>
            <button
              onClick={() => save(reel)}
              className="flex flex-col items-center text-white"
            >
              <Bookmark
                size={30}
                className={
                  savedReels[reel._id] ? "fill-yellow-400 text-yellow-400" : ""
                }
              />

              <span>{reel.savecount}</span>
            </button>
          </div>

          <div className="absolute bottom-10 left-5 text-white">
            <Link to={`/profile/${reel.admin}`}>
              <h2 className="font-bold">@{reel.adminname}</h2>
            </Link>
            <Link>
              {" "}
              <button
                onClick={() => deleteItem(reel._id)}
                className="mt-4 inline-flex items-center rounded-full border border-red-500/50 bg-red-500/20 px-5 py-2 text-sm font-semibold text-red-400 backdrop-blur-md transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/30 active:scale-95"
              >
                Delete
              </button>
            </Link>

            <p>{reel.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
