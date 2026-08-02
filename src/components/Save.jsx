import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Bookmark } from "lucide-react";
import axios from "axios";

const Save = () => {
  const [savedReels, setSavedReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSavedReels() {
      try {
        const res = await axios.get("http://localhost:3000/api/save", {
          withCredentials: true,
        });
        console.log(res.data);

        setSavedReels(res.data.fooditem);
      } catch (err) {
        console.log(err);
        setError("Unable to load saved reels.");
      } finally {
        setLoading(false);
      }
    }

    fetchSavedReels();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        Loading saved reels...
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-black text-white gap-4 px-6 text-center">
        <p>{error}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black"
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
          {savedReels.map((reel) => (
            <div
              key={reel._id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-950"
            >
              <video
                src={reel.food.video}
                controls
                className="h-72 w-full object-cover"
              />
              <div className="p-4 space-y-2 text-white">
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
                <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                  <span>{reel.food.likecount} likes</span>
                  <span>{reel.food.commentcount} comments</span>
                  <span>{reel.food.savecount} saves</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Save;
