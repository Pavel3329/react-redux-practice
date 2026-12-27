import Filter from "./components/Filter";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <main className="container">
      <h1>User List</h1>
      <Filter />
      <UserList />
    </main>
  );
}

export default App;
