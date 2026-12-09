import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/users">Users</Link>
    </nav>
  );
}

export default Navbar;

// Link — компонент React Router, -меняет URL через React Router без полной перезагрузки страницы.
// -Он только инициирует переход по адресу. (предназначен для перехода между маршрутами)

// Link, -Навигация: куда перейти
// useParams()	Чтение параметров: какое значение содержится в URL
