// import { addTodoAction, removeAction, toggleAction } from "./redux/actions";

import TodoForm from "./components/todoForm";
import TodoList from "./components/todoList";

function App() {
  return (
    <main>
      <h1>Redux ToDo List</h1>

      <TodoForm />
      <TodoList />
    </main>
  );
}

export default App;

// Отображает TodoForm и TodoList
