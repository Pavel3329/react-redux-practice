import { useSelector } from "react-redux";

function TodoList() {
  // useSelector() — хук из react-redux. -Он получает доступ к Store через Provider.
  //   state — текущее состояние, которое хранится в Store,   -- state.todos — массив задач из этого состояния.
  const todos = useSelector((state) => state.todos);

  //   Когда массив state.todos изменяется, -useSelector() обнаруживает изменение выбранного значения и повторно рендерит TodoList.

  return (
    <section>
      <h2>Tasks</h2>

      {todos.length === 0 ? (
        <p>No tasks yet</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.text}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoList;

// TodoList, -Компонент списка задач, читает состояние.
