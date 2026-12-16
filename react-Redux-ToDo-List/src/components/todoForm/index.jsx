import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodoAction } from "../../redux/actions";
import styles from "./styles.module.css";

function TodoForm() {
  const [text, setText] = useState("");
  //   useDispatch() — хук библиотеки react-redux.
  //   может отправлять действия в наше хранилище, не импортируя store напрямую.
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) return;

    const id = crypto.randomUUID();

    // Вызываем нашу функцию из redux/actions/. Она создаёт и возвращает объект action.
    const action = addTodoAction(id, trimmedText);

    // Передаём созданный объект в метод dispatch нашего Store.
    // здесь запускается изменение состояния.
    dispatch(action);

    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        className={styles.input}
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Enter a new task"
      />

      <button type="submit" className={styles.button}>
        Add Task
      </button>
    </form>
  );
}

export default TodoForm;

// TodoForm, -Компонент добавления задач, отправляет действия. -Создаёт новую задачу.
// TodoForm может получить метод dispatch через useDispatch().
