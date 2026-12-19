import React, { useContext } from "react";
import { Description, Dropdown, Header, Kbd, Label } from "@heroui/react";
import { TrashBin } from "@gravity-ui/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { AuthContext } from "../../../Contexts/AuthContext";

export default function DeletePost({ postID }: { PostID: string }) {
  const { token } = useContext(AuthContext);
const queryClient = useQueryClient()
  const {mutate} = useMutation({
    mutationFn: deletePost,
    onSuccess: (data) => {
      console.log(data);
    queryClient.invalidateQueries({queryKey:['posts']})
    },
    onError: (err) => {
      console.log(err.response);
    },
  });

  function deletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${postID}`, {
      headers: {
        token: token,
      },
    });
  }

  return (
    <Dropdown.Section>
      <Header>Danger zone</Header>
      <Dropdown.Item onClick={()=>{mutate()}} id="delete-post" textValue="Delete post" variant="danger">
        <div className="flex h-8 items-start justify-center pt-px">
          <TrashBin className="size-4 shrink-0 text-danger" />
        </div>
        <div className="flex flex-col">
          <Label>Delete</Label>
          <Description>Remove post</Description>
        </div>
        <Kbd className="ms-auto" slot="keyboard" variant="light">
          <Kbd.Abbr keyValue="command" />
          <Kbd.Abbr keyValue="shift" />
          <Kbd.Content>D</Kbd.Content>
        </Kbd>
      </Dropdown.Item>
    </Dropdown.Section>
  );
}
