import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "../../redux/actions";

function NoteForm() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !text.trim()) return;

    const note = {
      // встроенный браузерный API для генерации уникальных идентификаторов
      id: crypto.randomUUID(),
      title: title.trim(),
      text: text.trim(),
    };

    dispatch(addNote(note));

    setTitle("");
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create a note</h2>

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

      <button type="submit">Add note</button>
    </form>
  );
}

export default NoteForm;

// одновременно используем два разных вида состояния.
// useState;     -   (title, text);
// Redux Store   -       notes

// Не нужно помещать абсолютно все состояния приложения в Redux.
// Локальные данные формы вполне разумно хранить через useState, а готовые заметки, -в Redux.
