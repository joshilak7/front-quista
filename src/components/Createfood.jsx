import axios from "axios";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAdminLoggedIn } from "../utils/auth";

const Createfood = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      navigate("/admin/login");
    }
  }, [navigate]);

  async function nn(e) {
    e.preventDefault();

    const foodname = e.target.foodname.value;
    const desc = e.target.description.value;
    const file = e.target.file.files[0];

    if (!foodname || !desc || !file) {
      alert("Please fill all fields and select a video");
      return;
    }

    const formData = new FormData();
    formData.append("name", foodname);
    formData.append("description", desc);
    formData.append("video", file);

    try {
      console.log("Uploading food:", foodname);
      const n = await axios.post("http://localhost:3000/food", formData, {
        withCredentials: true,
      });
      console.log("Upload successful:", n);
      alert("Food added successfully!");
      navigate("/");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Failed to upload food. Please try again.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
      <div className="w-full max-w-md rounded-2xl sm:rounded-3xl border border-slate-300 bg-white p-6 sm:p-10 shadow-2xl">
        {/* Avatar */}
        <div className="mb-6 sm:mb-8 flex justify-center">
          <div className="flex h-16 sm:h-20 w-16 sm:w-20 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-2xl sm:text-3xl font-bold text-white shadow-[0_0_40px_rgba(99,102,241,0.6)]">
            🍔
          </div>
        </div>

        {/* Title */}
        <h1 className="text-center text-2xl sm:text-4xl font-bold text-slate-900">
          Add Food
        </h1>

        {/* Subtitle */}
        <p className="mt-2 sm:mt-3 mb-6 sm:mb-10 text-center text-xs sm:text-base text-slate-500">
          Upload your food details and video.
        </p>

        {/* Form */}
        <form className="space-y-4 sm:space-y-6" onSubmit={nn}>
          {/* Food Name */}
          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-700">
              Food Name
            </label>
            <input
              id="foodname"
              name="foodname"
              type="text"
              placeholder="Enter food name"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-slate-300 bg-slate-50 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Enter description"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-slate-300 bg-slate-50 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 resize-none"
            ></textarea>
          </div>

          {/* File Upload */}
          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-700">
              Upload Video
            </label>
            <input
              id="file"
              name="file"
              type="file"
              accept="video/*"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-slate-300 bg-slate-50 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-slate-900 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 file:mr-3 file:px-2 file:py-1 file:rounded file:border-0 file:text-xs sm:file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-xl sm:rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 py-3 sm:py-4 font-semibold text-white text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]"
          >
            Add Food
          </button>
        </form>
      </div>
    </div>
  );
};

export default Createfood;
