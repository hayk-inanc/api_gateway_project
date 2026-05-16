const initialState = {
  users: [],
  loading: false,
};

export default function userReducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_USERS_REQUEST":
      return { ...state, loading: true };

    case "FETCH_USERS_SUCCESS":
      return { ...state, loading: false, users: action.payload };

    default:
      return state;
  }
}