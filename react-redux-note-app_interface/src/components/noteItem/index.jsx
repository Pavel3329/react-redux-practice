function NoteItem({ note }) {
  return (
    <article>
      <h3>{note.title}</h3>
      <p>{note.text}</p>
    </article>
  );
}

export default NoteItem;

// NoteItem получает данные через обычные props от NoteList. Напрямую обращаться к Redux Store ему пока не требуется.
