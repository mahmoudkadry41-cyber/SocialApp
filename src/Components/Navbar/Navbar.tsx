import { NavLink, useNavigate } from "react-router";
import {
  LuNewspaper,
  LuUser,
  LuBell,
  LuChevronDown,
} from "react-icons/lu";
import { useContext, useState } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import type { authType } from "../../Contexts/AuthContext";

export default function Navbar() {
const { token, removeToken } = useContext<authType | null>(AuthContext)!;
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  if (!token) return null;

  function handleLogout() {
    removeToken();
    setIsOpen(false);
    navigate("/auth/login");
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="/home/feeds" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shadow-xs">
            RP
          </div>
          <span className="text-lg font-bold text-slate-900 hidden sm:inline">
            Route Posts
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink
            to="/home/feeds"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-blue-600 bg-blue-50 transition"
          >
            <LuNewspaper className="text-base" />
            <span>Feed</span>
          </NavLink>

          <NavLink
            to="/home/profile"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <LuUser className="text-base" />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/home/notifications"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
          >
            <LuBell className="text-base" />
            <span className="hidden md:inline">Notifications</span>
          </NavLink>
        </nav>

        {/* User Profile */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-slate-100 transition cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
              alt="Mahmoud Kadry"
              className="w-8 h-8 rounded-full object-cover border border-slate-200"
            />
            <span className="text-sm font-semibold text-slate-800 hidden sm:inline">
              Mahmoud Kadry
            </span>
            <LuChevronDown
              className={`text-slate-500 text-sm transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl border border-slate-200 shadow-md py-1.5 z-40">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-left px-3.5 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
              >
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}