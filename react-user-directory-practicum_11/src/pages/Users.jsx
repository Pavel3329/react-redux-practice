import { Link } from "react-router-dom";
import { users } from "../data/users";

function Users() {
  return (
    <main>
      <h1>Users</h1>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {/* формируем адрес динамически из ID каждого пользователя. */}
            <Link to={`/user/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default Users;
