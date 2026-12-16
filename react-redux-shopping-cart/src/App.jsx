import ProductList from "./components/productList";
import Cart from "./components/cart";

function App() {
  return (
    <main>
      <ProductList />
      <Cart />
    </main>
  );
}

export default App;

// useSelector()	Получаем нужные данные из состояния Store.
// useDispatch()	Получаем метод dispatch объекта Store, через который отправляем action.
