import React from "react";
import UserForm from "./components/UserForm";
import UserDetails from "./components/UserDetails";


class App extends React.Component {
    state = {
    username: "",
    user: null,
    repos: [],
    loading: false,
    error: null,
  };


handleInputChange = (value) => {
    this.setState({ username: value });
  };


fetchGitHubData = async () => {
  const { username } = this.state;
  if (!username) return;

  this.setState({ loading: true, error: null });


  try {
    const userResponse = await fetch(`https://api.github.com/users/${username}`);
    if (!userResponse.ok) {
      throw new Error("GitHub user not found");
    }
    const userData = await userResponse.json();


const reposResponse = await fetch(
    `https://api.github.com/users/${username}/repos`
    );
  const reposData = await reposResponse.json();


this.setState({
  user: userData,
  repos: reposData,
  loading: false,
    });
      } catch (error) {
        this.setState({ error: error.message, loading: false });
    }
  };


resetApp = () => {
  this.setState({
      username: "",
      user: null,
      repos: [],
      error: null,
      loading: false,
    });
  };


render() {
const { username, user, repos, loading, error } = this.state;


return (
<div className="p-6 max-w-xl mx-auto">
<h1 className="text-2xl font-bold mb-4">GitHub User Search</h1>


{!user && (
<UserForm
username={username}
onChange={this.handleInputChange}
onSubmit={this.fetchGitHubData}
loading={loading}
/>
)}


{error && <p className="text-red-500 mt-2">{error}</p>}


{user && (
<UserDetails user={user} repos={repos} onReset={this.resetApp} />
)}
</div>
);
}
}


export default App;