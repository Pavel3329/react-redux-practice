import { useDispatch } from "react-redux";
import { deleteNote } from "../../redux/actions";
import styles from "./styles.module.css";

function NoteItem({ note, onEdit }) {
  const dispatch = useDispatch();

  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{note.title}</h3>

      <p className={styles.text}>{note.text}</p>

      <div className={styles.actions}>
        <button
          className={styles.editButton}
          type="button"
          onClick={() => onEdit(note)}
        >
          Edit
        </button>

        <button
          className={styles.deleteButton}
          type="button"
          onClick={() => dispatch(deleteNote(note.id))}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default NoteItem;

// NoteItem получает саму заметку через props от NoteList, но удаляет её через Redux с помощью dispatch.
// props и Redux прекрасно работают вместе в рамках одного компонента. Они не исключают друг друга.

// Edit -Вызывает onEdit(note) - Изменяет локальное состояние Main - Пока не изменяет саму заметку
// Delete; - Вызывает dispatch(deleteNote(note.id)) -Изменяет глобальное состояние Redux  -Удаляет заметку из Store

// Нажатие Edit только открывает режим редактирования. Само обновление данных произойдёт при сохранении формы.
