import {
  LuNewspaper,
  LuFileText,
  LuUsers,
  LuBookmark,
} from "react-icons/lu";

export default function LeftSidebar() {
  return (
    <aside className="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs h-fit">
      <ul className="space-y-1">
        <li>
          <a
            href="#feed"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-blue-50 text-blue-600 transition"
          >
            <LuNewspaper className="text-base shrink-0" />
            <span>Feed</span>
          </a>
        </li>

        <li>
          <a
            href="#my-posts"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
          >
            <LuFileText className="text-base shrink-0" />
            <span>My Posts</span>
          </a>
        </li>

        <li>
          <a
            href="#community"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
          >
            <LuUsers className="text-base shrink-0" />
            <span>Community</span>
          </a>
        </li>

        <li>
          <a
            href="#saved"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
          >
            <LuBookmark className="text-base shrink-0" />
            <span>Saved</span>
          </a>
        </li>
      </ul>
    </aside>
  );
}