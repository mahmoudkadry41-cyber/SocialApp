import React from "react";
import { LuHeart, LuMessageCircle, LuShare2 } from "react-icons/lu";

export default function Post() {
  return (
    <>
      {/* 3. Single Post Card Template (لما تعرض البوستات بالـ map) */}
      <article className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        {/* Post Header */}
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
            alt="Author"
            className="w-10 h-10 rounded-full object-cover border border-slate-200"
          />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Mahmoud Kadry</h3>
            <p className="text-xs text-slate-500">@mahmoud · 2h ago · Public</p>
          </div>
        </div>

        {/* Post Body */}
        <p className="text-sm text-slate-800 leading-relaxed">
          Sample post text goes here...
        </p>

        {/* Post Image (اختياري) */}
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80"
          alt="Post attachment"
          className="w-full max-h-96 object-cover rounded-xl border border-slate-100"
        />

        {/* Post Footer Actions */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuHeart className="text-base" />
            <span>Like (0)</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuMessageCircle className="text-base" />
            <span>Comment (0)</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuShare2 className="text-base" />
            <span>Share</span>
          </button>
        </div>
      </article>
    </>
  );
}