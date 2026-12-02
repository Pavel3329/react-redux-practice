// useWatch()	Подписывается на изменения выбранного поля
import { useForm, useWatch } from "react-hook-form";
import styles from "./DynamicForm.module.css";

function DynamicForm() {
  const {
    register, // Подключает HTML-поля к React Hook Form
    handleSubmit, // Управляет проверкой и отправкой формы

    control, //   Предоставляет Внутренний механизм подписки для useWatch
    formState: { errors }, // Содержит информацию о состоянии формы {Содержит ошибки валидации}

    // Создаёт механизм управления формой и задаёт режим проверки
  } = useForm({ mode: "onChange" }); // Запускает валидацию при изменениях полей

  // Получает текущее значение первого поля и инициирует обновление своего React-компонента.
  const firstField = useWatch({
    control,
    name: "firstField",
    defaultValue: "",
  });

  // Определяет, показывать ли второе поле (условие отображения)
  const isFirstFieldValid = firstField.length >= 5;

  // Вызывается после успешной валидации формы.
  const onSubmit = (data) => {
    console.log("Form data:", data);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.field}>
        <label htmlFor="firstField">First Field</label>

        <input
          id="firstField"
          type="text"
          placeholder="Enter at least 5 characters"
          //   Подключает первое поле и его правила валидации (регистрация поля.)
          {...register("firstField", {
            // назначение Правил проверки: (поле обязательно и должно содержать минимум пять символов.)
            required: "This field is required",
            minLength: {
              value: 5,
              message: "Enter at least 5 characters",
            },
          })}
        />
        {/* ...register()  --возвращает объект с необходимыми свойствами и обработчиками. 
             Оператор spread передаёт их элементу <input>. */}
        {errors.firstField && (
          <p className={styles.error}>{errors.firstField.message}</p>
        )}
      </div>

      {/* условный рендеринг */}
      {isFirstFieldValid && (
        <div className={styles.field}>
          <label htmlFor="secondField">Second Field</label>

          <input
            id="secondField"
            type="text"
            placeholder="Enter second field"
            {...register("secondField", {
              required: "This field is required",
            })}
          />

          {errors.secondField && (
            <p className={styles.error}>{errors.secondField.message}</p>
          )}
        </div>
      )}

      <button className={styles.button} type="submit">
        Submit
      </button>
    </form>
  );
}

export default DynamicForm;

// мы используем mode: "onChange", потому что по условию второе поле должно появляться сразу после ввода
// достаточного количества символов.

// watch отвечает за наблюдение и условное отображение, а register — за подключение поля и правила валидации.

// React Hook Form не требует рендера на каждый символ, но когда интерфейс зависит от каждого изменения, мы осознанно используем подписку.

// тут мы осознанно используем подписку, Поэтому тут у нас рендерится после каждого введенного символа.
// Подписка — это механизм, при котором одна часть программы сообщает другой:
// «Когда определённые данные изменятся, уведомь меня об этом».
