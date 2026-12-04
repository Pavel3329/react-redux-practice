function Post({ post, onDeletePost }) {
  return (
    <article>
      <h3>{post.title}</h3>
      <p>{post.text}</p>
      <small>ID публикации: {post.id}</small>

      <button type="button" onClick={() => onDeletePost(post.id)}>
        Удалить
      </button>
    </article>
  );
}

export default Post;
