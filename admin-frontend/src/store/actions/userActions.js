const API = "http://localhost:8000";

export const fetchUsers = () => {
  return (dispatch) => {
    dispatch({ type: "FETCH_USERS_REQUEST" });

    fetch(`${API}/users`)
      .then((res) => res.json())
      .then((data) =>
        dispatch({ type: "FETCH_USERS_SUCCESS", payload: data })
      );
  };
};

export const createUser = (user) => {
  return (dispatch) => {
    fetch(`${API}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    }).then(() => dispatch(fetchUsers()));
  };
};

export const deleteUser = (id) => {
  return (dispatch) => {
    fetch(`${API}/users/${id}`, {
      method: "DELETE",
    }).then(() => dispatch(fetchUsers()));
  };
};