import { createStore } from "redux";
import cartReducer from "./reducers";

const store = createStore(cartReducer);

export default store;

// store.js	Создаёт Redux Store

// createStore — фабрика Store
// createStore(cartReducer) - Функция из библиотеки Redux
