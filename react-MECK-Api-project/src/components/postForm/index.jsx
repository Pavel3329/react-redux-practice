import { useForm } from "react-hook-form";
import styles from "./styles.module.css";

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

  const onSubmit = async (data) => {
    try {
      await onCreatePost(data);
      reset();
    } catch {
      // App показывает ошибку; сохраняем введённый текст для повторной отправки.
    }
  };

  return (
    <section className={styles.card} id="create">
      <div className={styles.heading}>
        <h2>Написать пост</h2>
        <p>Поделитесь своими мыслями с сообществом.</p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label htmlFor="title">Заголовок</label>

          <input
            id="title"
            type="text"
            className={styles.input}
            placeholder="О чём ваша публикация?"
            aria-invalid={Boolean(errors.title)}
            {...register("title", {
              required: "Введите заголовок",
              minLength: {
                value: 3,
                message: "Минимум 3 символа",
              },
            })}
          />

          {errors.title && (
            <p className={styles.error} role="alert">
              {errors.title.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="text">Текст публикации</label>

          <textarea
            id="text"
            className={styles.textarea}
            placeholder="Расскажите что-нибудь интересное..."
            rows={6}
            aria-invalid={Boolean(errors.text)}
            {...register("text", {
              required: "Введите текст публикации",
              minLength: {
                value: 5,
                message: "Минимум 5 символов",
              },
            })}
          />

          {errors.text && (
            <p className={styles.error} role="alert">
              {errors.text.message}
            </p>
          )}
        </div>

        <button
          className={styles.submitButton}
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Публикация..." : "Опубликовать пост"}
        </button>
      </form>
    </section>
  );
}

export default PostForm;

// PostForm: собирает данные, валидирует ввод и передаёт данные в App через callback, -Не хранит список публикаций.

// useForm()	Управляет состоянием формы
// register()	Регистрирует поля и правила валидации
// handleSubmit()	Проверяет данные перед вызовом обработчика
// errors	Содержит ошибки проверки
// isSubmitting	Показывает, выполняется ли отправка
// onCreatePost(data)	Передаёт данные родителю
// reset()	Очищает форму после успешного выполнения callback
