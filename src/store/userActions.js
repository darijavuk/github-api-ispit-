export const setUsername = (username) => ({
type: "SET_USERNAME",
payload: username,
});


export const fetchGitHubUser = (username) => {
return async (dispatch) => {
dispatch({ type: "FETCH_START" });


try {
const userResponse = await fetch(`https://api.github.com/users/${username}`);
if (!userResponse.ok) throw new Error("User not found");
const userData = await userResponse.json();


const reposResponse = await fetch(
`https://api.github.com/users/${username}/repos`
);
const reposData = await reposResponse.json();


dispatch({
type: "FETCH_SUCCESS",
payload: { user: userData, repos: reposData },
});
} catch (error) {
dispatch({ type: "FETCH_ERROR", payload: error.message });
}
};
};


export const resetApp = () => ({
type: "RESET",
});