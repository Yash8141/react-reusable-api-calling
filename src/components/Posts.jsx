import { useFetch } from "../hooks/useFetch";

const Posts = () => {
  const { data, isError, isLoading } = useFetch("/posts");

  if (isLoading) {
    return <div>Loading...</div>
  }
  if (isError) {
    return <div>Error...</div>
  }
  return (
    <>
      Get All Posts Data
      <div>
        {data.data.map((post) => {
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
