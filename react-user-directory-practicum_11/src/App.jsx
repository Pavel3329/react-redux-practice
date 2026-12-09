import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Users from "./pages/Users";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/user/:userId" element={<UserProfile />} />{" "}
        {/* // : -динамический параметр. */}
      </Routes>
    </>
  );
}

export default App;

// BrowserRouter управляет маршрутизацией приложения.
// Routes выбирает подходящий маршрут по текущему URL.
// Route связывает конкретный адрес с React-компонентом.
