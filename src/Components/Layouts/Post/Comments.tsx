import { useQuery } from '@tanstack/react-query';
import {type Comment} from './../../../Types/Comments.type';
import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from '../../../Contexts/AuthContext';
import { Skeleton } from '@heroui/react';


export default function PostComments({postId,topCommentId}: { postId: string;topCommentId:string }) {

const {token}=useContext(AuthContext)
function getAllcomments(){
return axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,{
    headers:{
        token:token
    }
})
}

const {data,isLoading,isError} = useQuery({
    queryKey:["comments",postId],
    queryFn:getAllcomments
})
console.log(data, postId)
if(isLoading){
    return (
      <div className="space-y-2">
        <div className="rounded-xl border border-slate-100 bg-slate-50/90 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1">
              <Skeleton className="h-7 w-7 shrink-0 rounded-full bg-slate-200" />
              <Skeleton className="h-3 w-28 rounded-md bg-slate-200" />
            </div>
            <Skeleton className="h-2.5 w-20 rounded-md bg-slate-100" />
          </div>
          <Skeleton className="h-3 w-4/5 rounded-md bg-slate-200 ms-9" />
        </div>
      </div>
    );
    
    
}
const otherComments = data?.data.data.comments && data.data.data.comments.filter((comment:Comment)=> comment._id !== topCommentId)

  return (
<>
    {otherComments?.map((comment: Comment) => {
  return (
    <div
      key={comment._id}
      className="rounded-xl border border-slate-100 bg-slate-50/90 p-3 space-y-2"
    >
      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-2 min-w-0">
          {comment?.commentCreator?.photo && (
            <img
              src={comment.commentCreator.photo}
              alt={comment.commentCreator.name}
              className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
            />
          )}
          <span className="truncate text-xs font-bold text-slate-900">
            {comment?.commentCreator?.name}
          </span>
        </div>

        <span className="shrink-0 text-[11px] text-slate-400">
          {comment?.createdAt
            ? new Date(comment.createdAt).toLocaleString()
            : ""}
        </span>
      </div>

      <p className="ps-9 text-xs leading-relaxed text-slate-700">
        {comment?.content}
      </p>
    </div>
  );
})}
</>
    
  );
}