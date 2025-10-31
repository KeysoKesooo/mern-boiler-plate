import { useAuth } from "../../context/AuthContext";

export default function UserDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="p-8">
      <h1 className="text-xl font-bold">Welcome, {user?.name}</h1>
      <p>Role: {user?.role}</p>
      <button onClick={logout} className="bg-red-500 text-white px-4 py-2 mt-4 rounded">
        Logout
      </button>
    </div>
  );
}
