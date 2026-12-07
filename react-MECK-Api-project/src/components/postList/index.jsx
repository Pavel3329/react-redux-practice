import Post from "../post";
import styles from "./styles.module.css";

function PostList({ posts, onDeletePost }) {
  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Публикаций пока нет.</p>
        <span>Создайте первую публикацию!</span>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {posts.map((post) => (
        <Post key={post.id} post={post} onDeletePost={onDeletePost} />
      ))}
    </div>
  );
}

export default PostList;

// PostList и Post отображают данные, полученные через props,  -PostList: преобразует массив публикаций в компоненты Post.
