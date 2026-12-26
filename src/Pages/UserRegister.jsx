import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setUserLoggedIn } from "../utils/auth";

const UserRegister = () => {
  const navigate = useNavigate();
  async function input(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await axios.post(
      "https://backnd-quita-1.onrender.com/api/user/register",
      {
        fullname: name,
        email: email,
        password: password,
      },
      {
        withCredentials: true,
      },
    );

    setUserLoggedIn(true);
    navigate("/");
  }
  return (
    <div className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-black">
      <div className="w-full max-w-md rounded-2xl sm:rounded-3xl border border-zinc-700 bg-zinc-950 p-6 sm:p-10 shadow-2xl shadow-blue-500/10">
        <div className="mb-6 sm:mb-8 flex justify-center">
          <div className="flex h-16 sm:h-20 w-16 sm:w-20 items-center justify-center rounded-full bg-linear-to-r from-blue-500 via-cyan-500 to-sky-500 text-2xl sm:text-3xl font-bold text-white shadow-[0_0_40px_rgba(59,130,246,0.6)]">
            U
          </div>
        </div>

        <h1 className="text-center text-2xl sm:text-4xl font-bold text-white">
          User Register
        </h1>

        <p className="mt-2 sm:mt-3 mb-6 sm:mb-10 text-center text-xs sm:text-base text-zinc-400">
          Create your account and get started.
        </p>

        <form className="space-y-4 sm:space-y-6" onSubmit={input}>
          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-zinc-300">
              Full Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-zinc-700 bg-zinc-900/80 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-zinc-300">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-zinc-700 bg-zinc-900/80 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs sm:text-sm font-medium text-zinc-300">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              required
              className="w-full rounded-xl sm:rounded-2xl border border-zinc-700 bg-zinc-900/80 px-3 sm:px-5 py-3 sm:py-4 text-xs sm:text-base text-white placeholder:text-zinc-500 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl sm:rounded-2xl bg-linear-to-r from-blue-600 via-cyan-600 to-sky-600 py-3 sm:py-4 font-semibold text-white text-sm sm:text-base transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-zinc-400">
          Already have an account?{" "}
          <Link
            to="/user/login"
            className="font-semibold text-blue-400 transition hover:text-blue-300"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default UserRegister;
