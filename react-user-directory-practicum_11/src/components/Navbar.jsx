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

// Link меняет URL через React Router без полной перезагрузки страницы
