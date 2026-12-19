import { useQuery } from "@tanstack/react-query";
import axios, { isAxiosError } from "axios";
import { useContext, useState } from "react";
import { Link, useParams } from "react-router";
import { AuthContext } from "../../Contexts/AuthContext";
import {
  Button,
  Description,
  Dropdown,
  Header,
  Kbd,
  Label,
  Separator,
  Skeleton,
} from "@heroui/react";
import { EllipsisVertical, Pencil } from "@gravity-ui/icons";
import DeletePost from "../../Components/Layouts/Post/DeletePost";
import { LuHeart, LuMessageCircle, LuShare2 } from "react-icons/lu";
import PostComments from "../../Components/Layouts/Post/Comments";

export default function PostDetails() {
  const [openpostId, setPostId] = useState<string | null>(null);
  const { token, userId } = useContext(AuthContext) ?? {};
  const { id } = useParams();
  console.log(id);
  function getPostData() {
    return axios.get("https://route-posts.routemisr.com/posts", {
      headers: {
        token: token,
      },
    });
  }
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["post", id],
    queryFn: getPostData,
    gcTime: 5000
  });
  console.log(data);
  const posts = data?.data?.data?.posts ?? [];
  const thisPost = posts.find((post) => post._id === id);

  if (isLoading) {
    return (
      <>
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full bg-slate-200" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-3 w-1/4 rounded-md bg-slate-200" />
              <Skeleton className="h-2.5 w-2/5 rounded-md bg-slate-100" />
            </div>
          </div>

          <div className="space-y-2">
            <Skeleton className="h-3 w-4/5 rounded-md bg-slate-200" />
            <Skeleton className="h-3 w-3/5 rounded-md bg-slate-200" />
          </div>

          <Skeleton className="h-64 w-full rounded-xl bg-slate-200" />

          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <Skeleton className="h-6 w-20 rounded-lg bg-slate-100" />
            <Skeleton className="h-6 w-24 rounded-lg bg-slate-100" />
            <Skeleton className="h-6 w-20 rounded-lg bg-slate-100" />
          </div>
        </div>
      </>
    );
  }
  if (isError && isAxiosError(error)) {
    return (
      <>
        <h1 className="text-center text-sm font-bold text-red-600">
          {" "}
          {error?.response?.data.message}{" "}
        </h1>
        <button
          onClick={refetch}
          className="mx-auto mt-2 block rounded-lg bg-[#1447E6] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99] cursor-pointer"
        >
          Try Again
        </button>
      </>
    );
  }

  if (!thisPost) {
    return (
      <p className="text-center text-sm text-slate-500">
        couldn't find the post
      </p>
    );
  }

  return (
    <>
      <article
        key={thisPost._id}
        className="[overflow-anchor:none] bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3"
      >
        <div className="flex items-center  justify-between gap-3">
          <div className="flex items-center  justify-between gap-3">
            <img
              src={thisPost.user.photo}
              alt={thisPost.user.name}
              className="w-10 h-10 rounded-full object-cover border border-slate-200"
            />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {thisPost.user.name}
              </h3>
              <p className="text-xs text-slate-500">
                @{thisPost.user.username} ·{" "}
                {new Date(thisPost.createdAt).toLocaleString()} ·{" "}
                {thisPost.privacy}
              </p>
            </div>
          </div>

          {userId && userId === thisPost.user._id && (
            <Dropdown>
              <Button isIconOnly aria-label="Menu" variant="secondary">
                <EllipsisVertical className="outline-none" />
              </Button>
              <Dropdown.Popover>
                <Dropdown.Menu
                  onAction={(key) => {
                    if (key === "update-post") {
                      console.log("Update post:", thisPost._id);
                      // handleUpdate(post)
                    }
                    if (key === "delete-post") {
                      console.log("Delete post:", thisPost._id);
                      // handleDelete(post._id)
                    }
                  }}
                >
                  <Dropdown.Section>
                    <Header>Actions</Header>
                    <Dropdown.Item id="update-post" textValue="Update post">
                      <div className="flex h-8 items-start justify-center pt-px">
                        <Pencil className="size-4 shrink-0 text-muted" />
                      </div>
                      <div className="flex flex-col">
                        <Label>Update</Label>
                        <Description>Edit post details</Description>
                      </div>
                      <Kbd className="ms-auto" slot="keyboard" variant="light">
                        <Kbd.Abbr keyValue="command" />
                        <Kbd.Content>E</Kbd.Content>
                      </Kbd>
                    </Dropdown.Item>
                  </Dropdown.Section>

                  <Separator />

                  <DeletePost postID={thisPost._id} />
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          )}
        </div>

        <p className="text-sm text-slate-800 leading-relaxed">
          {thisPost.body}
        </p>

        {thisPost.image && (
          <Link to={"/home/PostDetails/" + thisPost._id}>
            <img
              src={thisPost.image}
              alt="Post attachment"
              className="w-full max-h-96 object-cover rounded-xl border border-slate-100"
            />
          </Link>
        )}

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-600">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuHeart className="text-base" />
            <span>Like {thisPost.likesCount}</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuMessageCircle className="text-base" />
            <span>Comment {thisPost.commentsCount}</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <LuShare2 className="text-base" />
            <span>Share {thisPost.sharesCount}</span>
          </button>
        </div>
        {/* خانة كتابة الكومنت */}
        <form className="flex items-center gap-2">
          <input
            type="text"
            placeholder="اكتب تعليقك..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1447E6] focus:bg-white focus:outline-none transition"
          />
          <button
            type="submit"
            className="rounded-xl bg-[#1447E6] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99] cursor-pointer"
          >
            Send
          </button>
        </form>

        {thisPost.topComment ? (
          <div className="space-y-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/90 p-3 space-y-2">
              <span className="inline-flex items-center rounded-md bg-[#1447E6]/10 px-2 py-0.5 text-[10px] font-bold text-[#1447E6]">
                Top Comment
              </span>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={thisPost.topComment.commentCreator?.photo}
                    alt={thisPost.topComment.commentCreator?.name}
                    className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
                  />
                  <span className="truncate text-xs font-bold text-slate-900">
                    {thisPost.topComment.commentCreator?.name}
                  </span>
                </div>

                <span className="shrink-0 text-[11px] text-slate-400">
                  {new Date(thisPost.topComment.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-700 ps-9">
                {thisPost.topComment.content}
              </p>
            </div>

            {
              <PostComments
                postId={thisPost._id}
                topCommentId={thisPost.topComment?._id}
              />
            }

            {/* {showAllComment? 
                    
                                        <>
                      <button
                        onClick={() =>ShowAllcomments(post.commentsCount)}
                        type="button"
                        className="px-1 text-xs font-semibold text-[#1447E6] hover:text-slate-900 hover:underline transition cursor-pointer"
                      >
                        View all comments
                      </button>
                    </>
                    
                    :<PostComments postId={post._id}/> } */}
          </div>
        ) : null}
      </article>
    </>
  );
}
