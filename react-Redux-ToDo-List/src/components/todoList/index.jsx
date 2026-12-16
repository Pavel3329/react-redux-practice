import { useSelector } from "react-redux";
import TodoItem from "../todoItem";
import styles from "./styles.module.css";

function TodoList() {
  // useSelector() — хук из react-redux. -Он получает доступ к Store через Provider.
  //   state — текущее состояние, которое хранится в Store,   -- state.todos — TodoList читает массив задач из Store.
  const todos = useSelector((state) => state.todos);

  //   Когда массив state.todos изменяется, -useSelector() обнаруживает изменение выбранного значения и повторно рендерит TodoList.

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        // TodoList передаёт одну конкретную задачу через props в TodoItem.
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;

// TodoList, -Компонент списка задач, читает состояние. - Получает массив задач и формирует список компонентов.
// TodoList может получить данные из Store через useSelector().
