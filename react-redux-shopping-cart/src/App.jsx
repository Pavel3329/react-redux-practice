import ProductList from "./components/productList";
import Cart from "./components/cart";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1>My Shopping Cart</h1>

      <div className="layout">
        <ProductList />
        <Cart />
      </div>
    </main>
  );
}

export default App;

// useSelector()	Получаем нужные данные из состояния Store.
// useDispatch()	Получаем метод dispatch объекта Store, через который отправляем action.
