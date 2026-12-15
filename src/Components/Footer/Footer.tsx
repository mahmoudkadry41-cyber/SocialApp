import { NavLink } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900">Route Posts</span>
          <span>·</span>
          <span>© 2026 All rights reserved.</span>
        </div>

        {/* Quick Links */}
        <div className="flex items-center gap-4 font-medium">
          <NavLink
            to="/home/feeds"
            className="hover:text-blue-600 transition"
          >
            Feed
          </NavLink>
          <NavLink
            to="/home/profile"
            className="hover:text-blue-600 transition"
          >
            Profile
          </NavLink>
          <a
            href="#privacy"
            className="hover:text-blue-600 transition"
          >
            Privacy
          </a>
          <a
            href="#terms"
            className="hover:text-blue-600 transition"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}