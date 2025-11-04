import { useState } from "react";
import { useFetch } from "../hooks/useFetch";

const Posts = () => {
    const posts = useFetch("/posts");
  const postData = posts?.data?.data;
  return (
    <>
      Get All Posts Data
      <div>
        {postData?.map((post) => {
          return (
            <span key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </span>
          );
        })}
      </div>
    </>
  );
};

export default Posts;
