import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./CatImage.module.css";

const API_URL = "https://api.thecatapi.com/v1/images/search";

export default function CatImage() {
  const [catUrl, setCatUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadCat = async (signal) => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(API_URL, { signal });
      setCatUrl(response.data[0].url);
    } catch (err) {
      if (err.code !== "ERR_CANCELED") {
        setError("Failed to load cat image.");
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    // AbortController, - встроенный механизм JavaScript Web API -инструмент для управления жизненным циклом асинхронной операции.
    // Получаем объект, который умеет подавать сигнал отмены.
    const controller = new AbortController();

    // Передаём сигнал в Axios
    axios
      .get(API_URL, { signal: controller.signal })
      .then((response) => {
        setCatUrl(response.data[0].url);
      })
      .catch((err) => {
        if (err.code !== "ERR_CANCELED") {
          setError("Failed to load cat image.");
        }
      });
    // Отменяем запрос при очистке
    return () => controller.abort();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Random Cat Image</h1>

      {loading && <p>Loading...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {catUrl && <img className={styles.image} src={catUrl} alt="Random cat" />}

      <button
        className={styles.button}
        onClick={() => loadCat()}
        disabled={loading}
      >
        {loading ? "Loading..." : "Load New Image"}
      </button>
    </div>
  );
}

// useEffect запускает запрос.
// AbortController позволяет его отменить
// return из useEffect сообщает React, что нужно выполнить при очистке.

// Зачем отменять запрос?  : Представим ситуацию:
// 1. Пользователь открывает страницу с кошками.
// 2. useEffect запускает запрос к TheCatAPI.
// 3. Сервер отвечает медленно.
// 4. Пользователь закрывает страницу или переходит на другую.
// 5. Компонент CatImage уже удалён, но запрос ещё выполняется.
// Без механизма отмены запрос может продолжить работу, хотя его результат больше не нужен.
