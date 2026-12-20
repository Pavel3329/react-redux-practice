import { useSelector } from "react-redux";
import NoteItem from "../noteItem";

function NoteList({ onEdit }) {
  const notes = useSelector((state) => state.notes);

  return (
    <section>
      <h2>Your notes</h2>

      {notes.length === 0 ? (
        <p>No notes yet.</p>
      ) : (
        notes.map((note) => (
          <NoteItem key={note.id} note={note} onEdit={onEdit} />
        ))
      )}
    </section>
  );
}

export default NoteList;

// NoteList выступает посредником. Он получает функцию onEdit от Main и передаёт её дальше в NoteItem.
// Сам он эту функцию не вызывает.
