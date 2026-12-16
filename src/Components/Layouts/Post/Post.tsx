import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { LuHeart, LuMessageCircle, LuShare2 } from "react-icons/lu";
import { AuthContext } from "../../../Contexts/AuthContext";
import type { Post } from "../../../Types/Posts.type";





export default function Post() {

const [postsList,setPostsList]=useState<null|Post[]>(null)
const {token} = useContext(AuthContext)

async function getAllPosts(){
  const {data} = await axios.get('https://route-posts.routemisr.com/posts',{
    headers : {
      token:token
    }
  })
  console.log(data.data.posts)
  setPostsList(data.data.posts)
}

useEffect(()=>{
getAllPosts()
},[])






  return (
    <>
    {postsList?.map((post)=>{
      return <article key={post._id} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        {/* Post Header */}
        <div className="flex items-center gap-3">
          <img
            src={post.user.photo}
            alt={post.user.name}
            className="w-10 h-10 rounded-full object-cover border border-slate-200"
          />
          <div>
            <h3 className="text-sm font-bold text-slate-900">{post.user.name}</h3>
            <p className="text-xs text-slate-500">@{post.user.username} · {new Date(post.createdAt).toLocaleString()} · {post.privacy} </p>
          </div>
        </div>

        {/* Post Body */}
        <p className="text-sm text-slate-800 leading-relaxed">
          {post.body}
        </p>

        {/* Post Image (اختياري) */}
          {post.image &&         <img
          src={post.image}
          alt="Post attachment"
          className="w-full max-h-96 object-cover rounded-xl border border-slate-100"
        />}

        {/* Post Footer Actions */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuHeart className="text-base" />
            <span>Like {post.likesCount} </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuMessageCircle className="text-base" />
            <span>Comment {post.commentsCount} </span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuShare2 className="text-base" />
            <span>Share {post.sharesCount}</span>
          </button>
        </div>
      </article>
      


    })}
    </>
  );
}