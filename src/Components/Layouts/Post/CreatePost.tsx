import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useContext, useRef } from "react";
import {
  LuGlobe,
  LuImage,
  LuSmile,
  LuSend
} from "react-icons/lu";
import { AuthContext } from "../../../Contexts/AuthContext";
import toast from "react-hot-toast";


export default function CreatePost() {


    const QueryClient = useQueryClient()
    
const postContent = useRef(null)
const postImage = useRef(null)
const {token}=useContext(AuthContext)
function handleAddPost(){
    const formData = new FormData()
    formData.append("body",postContent.current?.value)
    formData.append("image",postImage.current?.files[0])
    return axios.post(`https://route-posts.routemisr.com/posts`,formData,{
        headers:{
            token:token
        }
    })
}
const {mutate}=useMutation({
    mutationFn: handleAddPost,
    onSuccess:(dataOnsuccess)=>{
        console.log(dataOnsuccess.data.message)
        toast.success(dataOnsuccess.data.message)
        QueryClient.invalidateQueries({queryKey:['posts']})
    },
    onError:(err)=>{
        console.log(err.response.data.message)
        toast.error(err.response.data.message)
    },
    onSettled:()=>{}
})

  return (
      <form className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            {/* User Info & Privacy */}
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
                alt="Mahmoud Kadry"
                className="w-10 h-10 rounded-full object-cover border border-slate-200"
              />
              <div>
                <p className="text-sm font-bold text-slate-900">Mahmoud Kadry</p>
                <div className="inline-flex items-center gap-1 mt-0.5 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                  <LuGlobe className="text-xs text-slate-500" />
                  <select
                    aria-label="Post privacy"
                    className="bg-transparent focus:outline-none cursor-pointer text-xs"
                  >
                    <option value="public">Public</option>
                    <option value="friends">Friends</option>
                    <option value="private">Only me</option>
                  </select>
                </div>
              </div>
            </div>
    
            {/* Post Textarea */}
            <textarea
              ref={postContent}
              rows={3}
              placeholder="What's on your mind, Mahmoud?"
              className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition"
            />
    
            {/* Bottom Actions */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 sm:gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer">
                  <LuImage className="text-emerald-600 text-base" />
                  <span>Photo/Video</span>
                  <input ref={postImage} type="file" accept="image/*,video/*" className="hidden" />
                </label>
    
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                >
                  <LuSmile className="text-amber-500 text-base" />
                  <span>Feeling/Activity</span>
                </button>
              </div>
    
              <button
              onClick={()=>mutate()}
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition cursor-pointer shadow-xs"
              >
                <span>Post</span>
                <LuSend className="text-xs" />
              </button>
            </div>
          </form>
  )
}
