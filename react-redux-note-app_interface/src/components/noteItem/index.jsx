import { useDispatch } from "react-redux";
import { deleteNote } from "../../redux/actions";

function NoteItem({ note }) {
  const dispatch = useDispatch();

  return (
    <article>
      <h3>{note.title}</h3>
      <p>{note.text}</p>

      <button type="button" onClick={() => dispatch(deleteNote(note.id))}>
        Delete
      </button>
    </article>
  );
}

export default NoteItem;

// NoteItem получает саму заметку через props от NoteList, но удаляет её через Redux с помощью dispatch.
// props и Redux прекрасно работают вместе в рамках одного компонента. Они не исключают друг друга.
