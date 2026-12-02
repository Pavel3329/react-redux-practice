import { UserProvider } from "./context/UserProvider";
import MainComponent from "./components/MainComponent";
import "./styles/auth.css";

function App() {
  return (
    <UserProvider>
      <div className="auth-page">
        <MainComponent />
      </div>
    </UserProvider>
  );
}

export default App;

// данные движутся через функции и контекст, а React обновляет интерфейс в ответ на изменение состояния — не наоборот.
// UserProvider объединяет обычную композицию компонентов через children с механизмом Context.
// MainComponent становится вложенным элементом, а значит, может читать предоставленный контекст.
// {children} отвечает за вложенность компонентов, Context — за доступ к общим данным
