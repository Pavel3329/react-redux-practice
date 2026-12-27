import { useRef, useEffect } from "react";

function ValueDisplay({ value }) {
  const previousValue = useRef("");

  useEffect(() => {
    previousValue.current = value;
  }, [value]);

  return (
    <div>
      <p>Current Value: {value}</p>

      {/* eslint-disable-next-line react-hooks/refs */}
      <p>Previous Value: {previousValue.current}</p>
    </div>
  );
}

export default ValueDisplay;

// useRef — встроенный хук React, который возвращает объект с одним свойством current.

// useState — память компонента, связанная с рендерингом.
// useRef — сохраняемая между рендерами изменяемая ячейка памяти, обновление которой не инициирует рендеринг.
// useEffect — механизм выполнения эффектов после Commit.
