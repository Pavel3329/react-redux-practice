import axiosClient from "./axiosClient";

export const getPosts = async () => {
  const response = await axiosClient.get("/posts");
  return response.data;
};

export const createPost = async (postData) => {
  const response = await axiosClient.post("/posts", postData);
  return response.data;
};

export const deletePost = async (id) => {
  await axiosClient.delete(`/posts/${id}`);
};

// getPosts()	GET	Получить публикации
// createPost(postData)	POST	Создать публикацию
// deletePost(id)	DELETE	Удалить публикацию

// postData впоследствии будет объектом { title, text }.
