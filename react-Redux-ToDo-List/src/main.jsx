import React from "react";
import ReactDOM from "react-dom/client";
// именованный импорт. экспортирует компонент с именем Provider
import { Provider } from "react-redux";

import App from "./App.jsx";
import store from "./redux/store";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);

// Подключаем Provider, -Provider получает store
