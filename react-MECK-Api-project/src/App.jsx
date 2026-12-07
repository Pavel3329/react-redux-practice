import { useEffect, useState } from "react";
import { getPosts, createPost, deletePost } from "./api/postsApi";
import Header from "./components/header";
import PostList from "./components/postList";
import PostForm from "./components/postForm";
import styles from "./App.module.css";

const PAGE_SIZE = 5;

// два вида ошибок, для-того тобы ошибка POST или DELETE не скрывала уже загруженный список.
// loadError — ошибка первоначальной загрузки (GET).
// actionError — ошибка действия пользователя (POST или DELETE).
function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data);
      } catch {
        setLoadError("Не удалось загрузить публикации");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const handleCreatePost = async (data) => {
    setActionError("");
    try {
      await createPost(data);

      const updatedPosts = await getPosts();
      setPosts(updatedPosts);
      setVisibleCount((count) => Math.max(count, PAGE_SIZE));
    } catch (error) {
      console.error("Ошибка создания публикации:", error);
      setActionError("Не удалось создать публикацию. Попробуйте ещё раз.");
      throw error;
    }
  };

  const handleDeletePost = async (id) => {
    setActionError("");
    try {
      await deletePost(id);

      const updatedPosts = await getPosts();
      setPosts(updatedPosts);
    } catch (error) {
      console.error("Ошибка удаления публикации:", error);
      setActionError("Не удалось удалить публикацию. Попробуйте ещё раз.");
    }
  };

  // // Клиентская пагинация: отображаем часть posts без повторных запросов GET
  // posts — полный серверный результат, visiblePosts — его отображаемая часть.
  const visiblePosts = posts.slice(0, visibleCount);
  const hasMore = visibleCount < posts.length;

  return (
    <>
      <Header />

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Публикации сообщества</h1>
          <p>Делитесь идеями, мыслями и новостями.</p>
        </div>

        {actionError && (
          <p className={styles.actionError} role="alert">
            {actionError}
          </p>
        )}

        <div className={styles.layout}>
          <section id="posts" className={styles.posts}>
            <h2>Список публикаций</h2>

            <div className={styles.postScroll}>
              {loading ? (
                <p>Загрузка публикаций...</p>
              ) : loadError ? (
                <p role="alert">{loadError}</p>
              ) : (
                <>
                  <PostList
                    // передаём ссылки на функции.
                    posts={visiblePosts}
                    onDeletePost={handleDeletePost}
                  />
                  {hasMore && (
                    <button
                      className={styles.moreButton}
                      type="button"
                      onClick={() =>
                        setVisibleCount((count) => count + PAGE_SIZE)
                      }
                    >
                      Далее — показать ещё
                    </button>
                  )}
                  {posts.length > 0 && (
                    <p className={styles.counter}>
                      Показано {visiblePosts.length} из {posts.length}
                    </p>
                  )}
                </>
              )}
            </div>
          </section>

          <aside id="create" className={styles.sidebar}>
            {/* // передаём ссылки на функции. */}
            <PostForm onCreatePost={handleCreatePost} />
          </aside>
        </div>
      </main>
    </>
  );
}

export default App;

// App владеет состоянием публикаций.— хранит массив, управляет загрузкой и ошибками, координирует действия и управляет пагинацией
// PostList — получает массив через props и организует отображение списка.
// Post — отвечает за визуальное представление одной публикации.

// Пагинация управляет видимостью, а не количеством данных на сервере.

// Три основных потока данных:
// GET — первоначальная загрузка - App → postsApi → MockAPI → App.setPosts() → PostList → Post
// POST — создание - PostForm → App → postsApi → MockAPI → GET → setPosts()
// DELETE — удаление - Post → PostList → App → postsApi → MockAPI → GET → setPosts()

// После POST/DELETE повторно получаем данные для синхронизации с сервером.
