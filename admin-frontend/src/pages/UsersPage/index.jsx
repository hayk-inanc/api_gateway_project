import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser } from "../../store/actions/userActions";
import CreateUserForm from "../../components/CreateUserForm";

export default function UsersPage() {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <div>
      <h2>Пользователи</h2>

      <CreateUserForm />

      {loading ? (
        <p>Загрузка...</p>
      ) : (
        users.map((u) => (
          <div key={u.id}>
            {u.name} — {u.email}
            <button onClick={() => dispatch(deleteUser(u.id))}>
              Удалить
            </button>
          </div>
        ))
      )}
    </div>
  );
}