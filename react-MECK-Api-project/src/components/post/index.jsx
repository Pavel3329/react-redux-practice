import styles from "./styles.module.css";

function Post({ post, onDeletePost }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar} aria-hidden="true">
          M
        </div>

        <div className={styles.author}>
          <span className={styles.authorName}>MECK Community</span>
          <span className={styles.postId}>Публикация #{post.id}</span>
        </div>
      </div>

      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.text}>{post.text}</p>

      <div className={styles.footer}>
        <button
          className={styles.deleteButton}
          type="button"
          onClick={() => onDeletePost(post.id)}
        >
          Удалить публикацию
        </button>
      </div>
    </article>
  );
}

export default Post;
