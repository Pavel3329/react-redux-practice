import { useEffect, useState } from "react";
import { getPosts, createPost, deletePost } from "./api/postsApi";
import Header from "./components/header";
import PostList from "./components/postList";
import PostForm from "./components/postForm";
import styles from "./App.module.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch {
        setError("Не удалось загрузить публикации");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const handleCreatePost = async (data) => {
    try {
      await createPost(data);

      const updatedPosts = await getPosts();
      setPosts(updatedPosts);
    } catch (error) {
      console.error("Ошибка создания публикации:", error);
      setError("Не удалось создать публикацию");
    }
  };

  const handleDeletePost = async (id) => {
    try {
      await deletePost(id);

      const updatedPosts = await getPosts();
      setPosts(updatedPosts);
    } catch (error) {
      console.error("Ошибка удаления публикации:", error);
      setError("Не удалось удалить публикацию");
    }
  };

  return (
    <>
      <Header />

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Публикации сообщества</h1>
          <p>Делитесь идеями, мыслями и новостями.</p>
        </div>

        <div className={styles.layout}>
          <section id="posts" className={styles.posts}>
            <h2>Список публикаций</h2>

            <div className={styles.postScroll}>
              {loading ? (
                <p>Загрузка публикаций...</p>
              ) : error ? (
                <p role="alert">{error}</p>
              ) : (
                <div className={styles.postScroll}>
                  <PostList posts={posts} onDeletePost={handleDeletePost} />
                </div>
              )}
            </div>
          </section>

          <aside id="create" className={styles.sidebar}>
            <PostForm onCreatePost={handleCreatePost} />
          </aside>
        </div>
      </main>
    </>
  );
}

export default App;

// App — хранит массив публикаций, управляет загрузкой и ошибками.
// PostList — получает массив через props и организует отображение списка.
// Post — отвечает за визуальное представление одной публикации.
