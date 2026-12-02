import { createContext } from "react";

export const UserContext = createContext(null);

// Импортируем функцию React, создающую объект контекста.. -Контекст: Механизм предоставления значения компонентам

// null, -Потому что ожидаем, что настоящий объект данных будет предоставлен через UserProvider.
