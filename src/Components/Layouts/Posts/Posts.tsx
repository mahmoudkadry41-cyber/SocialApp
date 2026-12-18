import Post from "../Post/Post";
import CreatePost from "../Post/CreatePost";



export default function Posts() {
  return (
    <div className="space-y-4">
      {/* 1. Create Post Card */}
      <CreatePost/>

      {/* 2. Empty State Box */}
      <div className="bg-white rounded-2xl border border-slate-200 py-10 px-4 text-center shadow-xs">
        <p className="text-sm text-slate-500">
          No posts yet. Be the first one to publish.
        </p>
      </div>

     <Post/>
    </div>
  );
}