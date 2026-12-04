import Post from "../post";

function PostList({ posts }) {
  if (posts.length === 0) {
    return <p>Публикаций пока нет.</p>;
  }

  return (
    <div>
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;
