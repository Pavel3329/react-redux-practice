import Post from "../post";

function PostList({ posts, onDeletePost }) {
  if (posts.length === 0) {
    return <p>Публикаций пока нет.</p>;
  }

  return (
    <section>
      {posts.map((post) => (
        <Post key={post.id} post={post} onDeletePost={onDeletePost} />
      ))}
    </section>
  );
}

export default PostList;
