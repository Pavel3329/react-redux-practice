//initialState, -исходные данные.
// после создания хранилища эти данные становятся текущим состоянием Redux Store.
const initialState = {
  todos: [],
  count: 0,
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: action.payload.id,
            text: action.payload.text,
            completed: false,
          },
        ],
        count: state.count + 1,
      };

    case "REMOVE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    default:
      return state;
  }
};

export default todoReducer;

// Определяет, как изменится состояние после действия

// Редьюсер не вызывает Store и не отправляет ему данные самостоятельно. Он просто возвращает результат своего вызова,
// а библиотечный метод dispatch() получает этот результат и сохраняет в Store.
