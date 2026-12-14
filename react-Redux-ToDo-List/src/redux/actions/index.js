// Когда мы вызываем одну из этих функций, она возвращает обычный JavaScript-объект:
// Всё! Функция addTodoAction() +... + ... больше ничего не делает.
export const addTodoAction = (id, text) => {
  return {
    type: "ADD_TODO",
    payload: { id, text },
  };
};

export const removeAction = (id) => {
  return {
    type: "REMOVE_TODO",
    payload: { id },
  };
};

export const toggleAction = (id) => {
  return {
    type: "TOGGLE_TODO",
    payload: { id },
  };
};

// Описывает, что произошло/произойдёт: добавление, удаление, переключение задачи (действие)
// (Создаёт объект с описанием действия)
