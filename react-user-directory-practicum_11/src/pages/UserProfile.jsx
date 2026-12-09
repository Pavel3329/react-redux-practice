import { Link, useParams } from "react-router-dom";
import { users } from "../data/users";

function UserProfile() {
  const { userId } = useParams();

  //   Number(userId) Параметры URL всегда приходят строками, а наши id в массиве — числа.
  const user = users.find((user) => user.id === Number(userId));

  if (!user) {
    return (
      <main>
        <h1>User not found</h1>
        <Link to="/users">Back to users</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{user.name}</h1>
      <p>Age: {user.age}</p>
      <p>Bio: {user.bio}</p>

      <Link to="/users">Back to users</Link>
    </main>
  );
}

export default UserProfile;

// UserProfile.jsx — вся логика динамического маршрута:
// Для поиска пользователя нам не нужен useState или useEffect. Данные уже доступны локально.

// useParams() — хук получения параметров URL, (предоставляет информацию из URL..)
// (React Router извлекает из URL значение:)
