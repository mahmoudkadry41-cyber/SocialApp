import React from "react";
import { LuUser, LuLock, LuLogIn } from "react-icons/lu";

export default function Login() {
  return (
    <div className="w-full max-w-md mx-auto space-y-5">
      <div className="space-y-1 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Log in to Route Posts
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Log in and continue your social journey.
        </p>
      </div>

      <form className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="identifier"
            className="block text-sm font-medium text-slate-700"
          >
            Email or username
          </label>
          <div className="relative">
            <LuUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              id="identifier"
              name="identifier"
              type="text"
              placeholder="Enter your email or username"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <LuLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold py-2.5 text-sm transition cursor-pointer shadow-sm"
        >
          <LuLogIn className="text-base" />
          <span>Log In</span>
        </button>

        <div className="pt-1 text-center">
          <span className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition cursor-pointer">
            Forgot password?
          </span>
        </div>
      </form>
    </div>
  );
}