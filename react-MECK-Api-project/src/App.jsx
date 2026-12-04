import { useEffect, useState } from "react";
import { getPosts } from "./api/postsApi";
import PostList from "./components/postList";
import PostForm from "./components/postForm";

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
    console.log("Данные формы:", data);
  };

  return (
    <main>
      <h1>MECK Posts</h1>
      <h2>Список публикаций</h2>

      {loading ? (
        <p>Загрузка публикаций...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
        <>
          <PostList posts={posts} />
          <PostForm onCreatePost={handleCreatePost} />
        </>
      )}
    </main>
  );
}

export default App;

// App — хранит массив публикаций, управляет загрузкой и ошибками.
// PostList — получает массив через props и организует отображение списка.
// Post — отвечает за визуальное представление одной публикации.
