import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticleDetails from "./pages/ArticleDetails";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:id" element={<ArticleDetails />} />
      </Routes>
    </div>
  );
}

// Navbar + Routes — общая структура приложения

// BrowserRouter	Управляет маршрутизацией через браузерный History API
// Routes	Определяет, какой маршрут соответствует текущему URL
// Route	Связывает конкретный путь с React-компонентом
// path	Указывает шаблон адреса
// element	Определяет, что React должен отобразить
