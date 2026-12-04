import { useForm } from "react-hook-form";

function PostForm({ onCreatePost }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      text: "",
    },
  });

  //   сначала успешное создание публикации, потом очистка формы
  const onSubmit = async (data) => {
    await onCreatePost(data);
    reset();
  };

  return (
    <section>
      <h2>Написать пост</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="title">Заголовок</label>

          <input
            id="title"
            type="text"
            placeholder="Введите заголовок"
            {...register("title", {
              required: "Введите заголовок",
              minLength: {
                value: 3,
                message: "Минимум 3 символа",
              },
            })}
          />

          {errors.title && <p role="alert">{errors.title.message}</p>}
        </div>

        <div>
          <label htmlFor="text">Текст публикации</label>

          <textarea
            id="text"
            placeholder="Введите текст..."
            {...register("text", {
              required: "Введите текст публикации",
              minLength: {
                value: 5,
                message: "Минимум 5 символов",
              },
            })}
          />

          {errors.text && <p role="alert">{errors.text.message}</p>}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Публикация..." : "Опубликовать"}
        </button>
      </form>
    </section>
  );
}

export default PostForm;

// useForm()	Управляет состоянием формы
// register()	Регистрирует поля и правила валидации
// handleSubmit()	Проверяет данные перед вызовом обработчика
// errors	Содержит ошибки проверки
// isSubmitting	Показывает, выполняется ли отправка
// onCreatePost(data)	Передаёт данные родителю
// reset()	Очищает форму после успешного выполнения callback
