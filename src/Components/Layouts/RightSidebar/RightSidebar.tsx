import { LuUsers, LuSearch, LuUserPlus } from "react-icons/lu";

export default function RightSidebar() {
  return (
    <aside className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs h-fit space-y-3.5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <LuUsers className="text-blue-600 text-base" />
          <span>Suggested Friends</span>
        </div>
        <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
          5
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <LuSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
        <input
          type="text"
          placeholder="Search friends..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition"
        />
      </div>

      {/* Suggested Friend Item (كرر العنصر ده أو اعمله map لما تضيف اللوجيك) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
              alt="Ahmed Abd El-..."
              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">
                Ahmed Abd El-...
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                @ahmedabdel
              </p>
              <span className="inline-block mt-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                158 followers
              </span>
            </div>
          </div>

          <button
            type="button"
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100 transition cursor-pointer"
          >
            <LuUserPlus className="text-xs" />
            <span>Follow</span>
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
              alt="Alaa Ashraf"
              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">
                Alaa Ashraf
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                @alaaashraf
              </p>
              <span className="inline-block mt-0.5 text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                136 followers
              </span>
            </div>
          </div>

          <button
            type="button"
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-600 hover:bg-blue-100 transition cursor-pointer"
          >
            <LuUserPlus className="text-xs" />
            <span>Follow</span>
          </button>
        </div>
      </div>

      {/* Show More */}
      <button
        type="button"
        className="w-full pt-2 border-t border-slate-100 text-xs font-semibold text-blue-600 hover:text-blue-700 text-center cursor-pointer"
      >
        Show more
      </button>
    </aside>
  );
}