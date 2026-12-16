import { useDispatch } from "react-redux";
import { removeAction, toggleAction } from "../../redux/actions";
import styles from "./styles.module.css";

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeAction(todo.id));
  };

  const handleToggle = () => {
    dispatch(toggleAction(todo.id));
  };

  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
        />

        <span className={todo.completed ? styles.completed : ""}>
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        onClick={handleRemove}
        className={styles.deleteButton}
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;

// TodoItem — отображает одну задачу и позволяет изменить её статус или удалить.
// TodoItem тоже получает метод dispatch.
