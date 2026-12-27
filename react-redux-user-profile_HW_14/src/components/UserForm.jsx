import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUserInfo } from "../redux/actions";

function UserForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !status.trim()) {
      return;
    }

    dispatch(setUserInfo(name.trim(), status.trim()));

    setName("");
    setStatus("");
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>Edit User Information</h2>

      <label htmlFor="name">Name:</label>

      <input
        id="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label htmlFor="status">Status:</label>

      <input
        id="status"
        type="text"
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        required
      />

      <button type="submit">Save</button>
    </form>
  );
}

export default UserForm;
