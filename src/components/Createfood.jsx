import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

const Createfood = () => {
  const navigate = useNavigate();
  async function nn(e) {
    e.preventDefault();

    const foodname = e.target.foodname.value;
    const desc = e.target.description.value;
    const file = e.target.file.files[0];

    const formData = new FormData();
    formData.append("name", foodname);
    formData.append("description", desc);
    formData.append("video", file);

    console.log(foodname);
    const n = await axios.post("http://localhost:3000/food", formData, {
      withCredentials: true,
    });
    navigate("/");
  }
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-300 bg-white p-10 shadow-2xl">
        <div className="mb-8 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-3xl font-bold text-white shadow-[0_0_40px_rgba(99,102,241,0.6)]">
            🍔
          </div>
        </div>

        <h1 className="text-center text-4xl font-bold text-slate-900">
          Add Food
        </h1>

        <p className="mt-3 mb-10 text-center text-slate-500">
          Upload your food details.
        </p>

        <form className="space-y-6" onSubmit={nn}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Food Name
            </label>

            <input
              id="foodname"
              type="text"
              placeholder="Enter food name"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Description
            </label>

            <textarea
              id="description"
              rows="4"
              placeholder="Enter description"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
            ></textarea>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Upload File
            </label>

            <input
              id="file"
              type="file"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-3 text-slate-900 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-linear-to-r from-indigo-600 via-violet-600 to-fuchsia-600 py-4 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]"
          >
            Add Food
          </button>
        </form>
      </div>
    </div>
  );
};

export default Createfood;
