import { useApp } from "../contexts/AppContext";

function UserProfile() {
  const { state, dispatch } = useApp();

  const handleLogin = () => {
    dispatch({
      type: "SET_USER",
      payload: { id: 1, name: "Kanishka", role: "student" }
    });
  };

  return (
    <div className="p-4 border rounded">
      {state.user ? (
        <h2>Welcome, {state.user.name} 👋</h2>
      ) : (
        <p>No user logged in</p>
      )}
      <button
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={handleLogin}
      >
        Login as Kanishka
      </button>
    </div>
  );
}

export default UserProfile;
