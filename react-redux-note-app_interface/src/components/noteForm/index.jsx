import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote, updateNote } from "../../redux/actions";

function NoteForm({ editingNote, onCancel }) {
  //  ?.	 -Optional chaining — безопасное обращение к свойству
  //                 ??	    -Nullish coalescing — запасное значение при null или undefined
  const [title, setTitle] = useState(editingNote?.title ?? "");
  const [text, setText] = useState(editingNote?.text ?? "");
  // Если заметка выбрана, форма получает её существующий заголовок. Если нет, -пустую строку.

  const dispatch = useDispatch();

  // определяет режим работы всей формы.
  const isEditing = editingNote !== null;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !text.trim()) return;

    if (isEditing) {
      dispatch(
        updateNote({
          id: editingNote.id,
          title: title.trim(),
          text: text.trim(),
        }),
      );

      onCancel();
    } else {
      dispatch(
        addNote({
          // встроенный браузерный API для генерации уникальных идентификаторов
          id: crypto.randomUUID(),
          title: title.trim(),
          text: text.trim(),
        }),
      );

      setTitle("");
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit note" : "Create a note"}</h2>

      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <textarea
        placeholder="Note text"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button type="submit">{isEditing ? "Save changes" : "Add note"}</button>

      {isEditing && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default NoteForm;

// одновременно используем два разных вида состояния.
// useState;     -   (title, text);
// Redux Store   -       notes

// Локальные данные формы вполне разумно хранить через useState, а готовые заметки, -в Redux.
