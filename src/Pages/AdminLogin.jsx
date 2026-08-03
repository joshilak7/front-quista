import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { setAdminLoggedIn } from "../utils/auth";

const AdminLogin = () => {
  const navigate = useNavigate();

  async function input(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await axios.post(
        "http://localhost:3000/api/admin/login",
        {
          email: email,
          password: password,
        },
        {
          withCredentials: true,
        },
      );
      console.log(res);
      setAdminLoggedIn(true);
      navigate("/create/food");
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Please check your credentials.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 py-8 transition-all duration-300">
      <div className="w-full max-w-md rounded-2xl sm:rounded-3xl border border-slate-300 sm:border-zinc-800 bg-white sm:bg-zinc-950 p-6 sm:p-10 shadow-2xl transition-all duration-300 sm:shadow-[0_20px_80px_rgba(79,70,229,0.25)]">
        {/* Avatar */}
        <div className="mb-6 sm:mb-8 flex justify-center">
          <div className="flex h-16 sm:h-20 w-16 sm:w-20 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-2xl sm:text-3xl font-bold text-white shadow-[0_0_40px_rgba(99,102,241,0.6)]">
            A
          </div>
        </div>

        {/* Title */}
        <h1 className="text-center text-2xl sm:text-4xl font-bold text-slate-900 sm:text-white">
          Admin Login
        </h1>

        {/* Subtitle */}
        <p className="mt-2 sm:mt-3 mb-6 sm:mb-10 text-center text-xs sm:text-base text-slate-500 sm:text-zinc-400">
          Welcome back! Please login to continue.
        </p>

        {/* Form */}
        <form className="space-y-4 sm:space-y-6" onSubmit={input}>
          {/* Email */}
          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-700 sm:text-zinc-300">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="admin@example.com"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-slate-300 sm:border-zinc-700 bg-slate-50 sm:bg-zinc-900 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-slate-900 sm:text-white placeholder:text-slate-400 sm:placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 sm:dark:border-zinc-700 sm:dark:bg-zinc-900 sm:dark:text-white sm:dark:placeholder:text-zinc-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-slate-700 sm:text-zinc-300">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-slate-300 sm:border-zinc-700 bg-slate-50 sm:bg-zinc-900 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-slate-900 sm:text-white placeholder:text-slate-400 sm:placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 sm:dark:border-zinc-700 sm:dark:bg-zinc-900 sm:dark:text-white sm:dark:placeholder:text-zinc-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-xl sm:rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 py-3 sm:py-4 font-semibold text-white text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)]"
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-slate-600 sm:text-zinc-400">
          New Admin?{" "}
          <Link
            to="/admin/register"
            className="font-semibold text-indigo-600 transition hover:text-indigo-500 sm:text-indigo-400 sm:hover:text-indigo-300"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
