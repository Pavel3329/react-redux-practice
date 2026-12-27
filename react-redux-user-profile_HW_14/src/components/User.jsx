import { useSelector } from "react-redux";

function User() {
  const name = useSelector((state) => state.name);
  const status = useSelector((state) => state.status);

  return (
    <section className="user-info">
      <h2>User Information</h2>

      <p>Name: {name}</p>
      <p>Status: {status}</p>
    </section>
  );
}

export default User;
