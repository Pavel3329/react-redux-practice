import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UserProfile() {
  const { user, logoutUser } = useContext(UserContext);

  return (
    <div className="auth-card">
      <h2 className="profile-title">Профиль пользователя</h2>

      {/* Здесь данные не передаются через MainComponent как props. UserProfile самостоятельно читает их из Context. */}
      <p className="profile-info">Логин: {user.username}</p>
      <p className="profile-info">Email: {user.email}</p>

      {/* передаём ссылку на функцию, а не вызываем её во время рендера. */}
      <button className="profile-logout" onClick={logoutUser}>
        Выйти
      </button>
    </div>
  );
}

export default UserProfile;

// Показывает пользователя, (читает состояние) и позволяет выйти
// вызывает предоставленную функцию, чтобы запросить изменение.

// Profiler: Рендер — это вычисление. Коммит — это фиксация React-обновления.
// --Не каждый вызов компонента заканчивается отдельным коммитом. React может выполнять дополнительную или прерванную работу рендеринга.
// --И не каждый коммит обязательно означает заметное изменение DOM.
// Вложенные компоненты учитываются в общей работе дерева, и времена могут включать дочерние рендеры.
