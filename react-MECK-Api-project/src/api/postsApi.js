import axiosClient from "./axiosClient";

export const getPosts = async () => {
  const response = await axiosClient.get("/posts");
  return response.data;
};

export const createPost = async (data) => {
  const response = await axiosClient.post("/posts", data);
  return response.data;
};

export const deletePost = async (id) => {
  await axiosClient.delete(`/posts/${id}`);
};

// API-слой: изолирует HTTP-запросы от React-компонентов.

// getPosts()	GET	Получить публикации
// createPost(postData)	POST	Создать публикацию
// deletePost(id)	DELETE	Удалить публикацию
