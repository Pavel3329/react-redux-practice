import { ADD_NOTE, DELETE_NOTE, UPDATE_NOTE } from "../actions";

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

    case UPDATE_NOTE:
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id ? { ...note, ...action.payload } : note,
        ),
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

// .......

// UPDATE_NOTE:
// state.notes.map()	               -Перебираем все заметки и создаём новый массив
// note.id === action.payload.id	   -Ищем нужную заметку по ID
// ? { ...note, ...action.payload }	   -Свойства второго объекта перезаписывают одноимённые свойства первого.
// : note	                           -Остальные заметки оставляем без изменений

// Исходный объект не мутируется. ID сохраняется, а содержимое обновляется.
