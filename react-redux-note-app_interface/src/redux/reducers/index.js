import { ADD_NOTE, DELETE_NOTE } from "../actions";

const initialState = {
  notes: [],
};

const noteReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_NOTE:
      return {
        ...state,
        notes: [...state.notes, action.payload],
      };

    case DELETE_NOTE:
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.payload),
      };

    default:
      return state;
  }
};

export default noteReducer;

// ...state	        -Копируем свойства текущего состояния
// notes:	        -Переопределяем свойство notes
// ...state.notes	-Копируем элементы существующего массива
// action.payload	-Добавляем новую заметку
