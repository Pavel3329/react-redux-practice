import { useState } from "react";
import NoteForm from "../noteForm";
import NoteList from "../noteList";
import styles from "./styles.module.css";

function Main() {
  const [editingNote, setEditingNote] = useState(null);

  return (
    <main className={styles.main}>
      <NoteForm
        key={editingNote?.id ?? "new"}
        editingNote={editingNote}
        onCancel={() => setEditingNote(null)}
      />

      <NoteList onEdit={setEditingNote} />
    </main>
  );
}

export default Main;

// организация состояния редактирования общего родителя.

// editingNote={editingNote}	             -Передаём выбранную заметку в форму
// onCancel={() => setEditingNote(null)}	 -Передаём функцию выхода из режима редактирования
// onEdit={setEditingNote}	                 -Передаём функцию выбора заметки в NoteList

// При изменении key, React создаёт новый экземпляр компонента NoteForm, благодаря чему его локальные состояния инициализируются заново.
