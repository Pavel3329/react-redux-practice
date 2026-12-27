import { Provider } from "react-redux";
import store from "./redux/store";
import User from "./components/User";
import UserForm from "./components/UserForm";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <main className="container">
        <h1>User Profile</h1>

        <User />
        <UserForm />
      </main>
    </Provider>
  );
}

export default App;
