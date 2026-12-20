import { useSelector } from "react-redux";
import NoteItem from "../noteItem";

function NoteList() {
  const notes = useSelector((state) => state.notes);

  return (
    <section>
      <h2>Your notes</h2>

      {notes.length === 0 ? (
        <p>No notes yet.</p>
      ) : (
        notes.map((note) => <NoteItem key={note.id} note={note} />)
      )}
    </section>
  );
}

export default NoteList;
