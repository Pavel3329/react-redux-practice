import { useState } from "react";
import { UserContext } from "./UserContext";

// Именованный экспорт:
export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);

  function loginUser(data) {
    setUser({
      username: data.username,
      email: data.email,
    });
    setIsRegistered(true);
  }

  function logoutUser() {
    setUser(null);
    setIsRegistered(false);
  }

  return (
    // центральная точка Context, - предоставляем четырe значения всем компонентам ниже Provider, которые читают этот контекст.
    // два значения, -данные, - два, -функции.
    // Дочерние компоненты могут попросить владельца состояния изменить данные, не становясь их владельцами.
    <UserContext.Provider value={{ user, isRegistered, loginUser, logoutUser }}>
      {children}
    </UserContext.Provider>
  );
}
// {children} — это не часть Context, -children — обычный prop React, который позволяет передавать вложенные элементы компоненту.
// {children} работает с любыми компонентами, а не только с Provider.
// Provider — это уже механизм React Context.

// Хранит состояние определяющее, зарегистрирован ли пользователь и функции его изменения
// -Если вынести RegistrationForm за пределы UserProvider, наш вызов useContext уже не получит его значение.
// Пока пользователь печатает, UserProvider ничего не знает о введённых значениях. Ему нужны только готовые и прошедшие проверку данные.
