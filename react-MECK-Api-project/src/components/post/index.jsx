function Post({ post }) {
  return (
    <article>
      <h3>{post.title}</h3>
      <p>{post.text}</p>
      <small>ID публикации: {post.id}</small>
    </article>
  );
}

export default Post;
