import { useSelector } from "react-redux";
import NoteItem from "../noteItem";
import styles from "./styles.module.css";

function NoteList({ onEdit }) {
  const notes = useSelector((state) => state.notes);

  return (
    <section className={styles.container}>
      <div className={styles.heading}>
        <h2 className={styles.title}>Your notes</h2>

        <span className={styles.count}>{notes.length} notes</span>
      </div>

      {notes.length === 0 ? (
        <p className={styles.empty}>No notes yet.</p>
      ) : (
        <div className={styles.list}>
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} onEdit={onEdit} />
          ))}
        </div>
      )}
    </section>
  );
}

export default NoteList;

// NoteList выступает посредником. Он получает функцию onEdit от Main и передаёт её дальше в NoteItem.
// Сам он эту функцию не вызывает.
