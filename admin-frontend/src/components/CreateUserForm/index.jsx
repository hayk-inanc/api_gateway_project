import { useState } from "react";
import { useDispatch } from "react-redux";
import { createUser } from "../../store/actions/userActions";

export default function CreateUserForm() {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    dispatch(createUser({ name, email, password }));

    setName("");
    setEmail("");
    setPassword("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Пароль"
        value={password}
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button>Создать</button>
    </form>
  );
}