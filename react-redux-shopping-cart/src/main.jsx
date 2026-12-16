import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import store from "./redux/store";

import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);

// 1. React — отображает интерфейс и обрабатывает действия пользователя.
// 2. Redux — хранит общее состояние приложения и управляет его изменением.
// 3. React-Redux — соединяет React-компоненты с Redux Store.

// - useSelector позволяет компоненту получить нужные данные из Store.
// - useDispatch позволяет компоненту отправить действие в Store.
// - reducer определяет, как изменится состояние в ответ на это действие.
// - Provider обеспечивает доступ React-компонентов к Store.
