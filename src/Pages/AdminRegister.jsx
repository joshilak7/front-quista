import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminRegister = () => {
  const navigate = useNavigate();
  async function input(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(name, email, password);
    const res = await axios.post(
      "http://localhost:3000/api/admin/register",
      {
        name: name,
        email: email,
        password: password,
      },
      { withCredentials: true },
    );
    console.log(res);
    navigate("/create/food");
  }
  return (
    <div className="flex min-h-screen items-center justify-center  px-4 transition-all duration-300 ">
      <div className="w-full max-w-md rounded-3xl border border-slate-300 bg-white p-10 shadow-2xl transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-[0_20px_80px_rgba(16,185,129,0.25)]">
        <div className="mb-8 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-r from-emerald-500 via-green-500 to-teal-500 text-3xl font-bold text-white shadow-[0_0_40px_rgba(16,185,129,0.6)]">
            A
          </div>
        </div>

        <h1 className="text-center text-4xl font-bold text-slate-900 dark:text-white">
          Admin Register
        </h1>

        <p className="mt-3 mb-10 text-center text-slate-500 dark:text-zinc-400">
          Create your administrator account.
        </p>

        <form className="space-y-6" onSubmit={input}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-zinc-300">
              Full Name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-zinc-300">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="admin@example.com"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-zinc-300">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-4 text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-500"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-linear-to-r from-emerald-600 via-green-600 to-teal-600 py-4 font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-600 dark:text-zinc-400">
          Already have an account?{" "}
          <Link
            to="/admin/login"
            className="font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminRegister;
