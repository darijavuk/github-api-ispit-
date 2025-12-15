const initialState = {
username: "",
user: null,
repos: [],
loading: false,
error: null,
};


const userReducer = (state = initialState, action) => {
switch (action.type) {
case "SET_USERNAME":
return { ...state, username: action.payload };


case "FETCH_START":
return { ...state, loading: true, error: null };


case "FETCH_SUCCESS":
return {
...state,
loading: false,
user: action.payload.user,
repos: action.payload.repos,
};


case "FETCH_ERROR":
return { ...state, loading: false, error: action.payload };


case "RESET":
return initialState;


default:
return state;
}
};


export default userReducer;