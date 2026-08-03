import { Grid3X3, Clapperboard } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Profile() {
  const { id } = useParams();

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function item() {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/food/item/${id}`,
          {
            withCredentials: true,
          },
        );

        console.log(res.data);
        setPosts(res.data.user);
      } catch (err) {
        console.log(err);
      }
    }

    item();
  }, [id]);

  if (posts.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-700 text-white">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
          <img
            src="https://i.pravatar.cc/250?img=15"
            alt=""
            className="w-40 h-40 rounded-full object-cover border"
          />

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="text-3xl font-semibold">{posts[0].admin.name}</h1>

              <button className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">
                Follow
              </button>
            </div>

            <div className="flex gap-8 mt-6 text-lg">
              <p>
                <span className="font-bold">{posts.length}</span> Posts
              </p>
            </div>

            <div className="mt-6">
              <h2 className="font-bold text-xl">{posts[0].adminname}</h2>

              <p className="mt-2 text-gray-700">{posts[0].description}</p>
            </div>
          </div>
        </div>

        <div className="border-t mt-12">
          <div className="flex justify-center gap-14 py-4 font-semibold">
            <div className="flex items-center gap-2 border-t-2 border-black pt-3">
              <Grid3X3 size={18} />
              POSTS
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-5">
          {posts.map((post) => (
            <div
              key={post._id}
              className="relative group bg-black rounded-lg overflow-hidden"
            >
              <video
                src={post.video}
                controls
                className="w-full h-80 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;
