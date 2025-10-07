import { useAuth } from "../hooks/useAuth";

const LogoutButton = () => {
  const { logout } = useAuth();

  return (
    <button className="btn btn-danger" onClick={logout}>
      Logout
    </button>
  );
};

export default LogoutButton;
