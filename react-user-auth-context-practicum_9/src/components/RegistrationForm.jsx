import { useContext } from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../context/UserContext";

function RegistrationForm() {
  const { loginUser } = useContext(UserContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(data) {
    loginUser(data);
  }

  return (
    <>
      <h1 className="auth-title">Welcome to website</h1>

      <form className="auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="auth-field">
          <label htmlFor="username">Логин:</label>
          <input
            id="username"
            type="text"
            {...register("username", {
              required: "Введите логин",
            })}
          />
          {errors.username && (
            <p className="auth-error">{errors.username.message}</p>
          )}
        </div>

        <div className="auth-field">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "Введите email",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Некорректный email",
              },
            })}
          />
          {errors.email && <p className="auth-error">{errors.email.message}</p>}
        </div>

        <div className="auth-field">
          <label htmlFor="password">Пароль:</label>
          <input
            id="password"
            type="password"
            {...register("password", {
              required: "Введите пароль",
              minLength: {
                value: 6,
                message: "Минимум 6 символов",
              },
            })}
          />
          {errors.password && (
            <p className="auth-error">{errors.password.message}</p>
          )}
        </div>

        <button className="auth-button" type="submit">
          Регистрация
        </button>
      </form>
    </>
  );
}

export default RegistrationForm;

// React Hook Form, -Управляет вводом и проверкой значений.

// Названия ключей определяются строками в register():
// register("username")
// register("email")
// register("password")
