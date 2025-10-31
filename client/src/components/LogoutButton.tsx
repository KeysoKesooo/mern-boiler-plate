import { logoutUser } from "../services/authService";

export default function LogoutButton() {
  const handleLogout = async () => {
    await logoutUser();
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return <button onClick={handleLogout}>Logout</button>;
}
