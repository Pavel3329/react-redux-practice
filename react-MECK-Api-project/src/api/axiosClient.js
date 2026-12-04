import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://6b127c2c346a7b14ea75193e.mockapi.io",
  timeout: 10000,
});

export default axiosClient;

// axios.create() создаёт отдельный экземпляр Axios с общими настройками.

// baseURL — адрес нашего MockAPI, чтобы не повторять его в каждом запросе.

// timeout: 10000 — ограничение ожидания ответа до 10 секунд.

// export default — позволяет импортировать этот клиент в другие файлы.
