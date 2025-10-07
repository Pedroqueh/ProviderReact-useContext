import LoginButton from "./components/LoginButton";
import LogoutButton from "./components/LogoutButton";
import { useAuth } from "./hooks/useAuth";

const App = () => {
  // const { user } = useAuth();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="container">
        <h1>Debe iniciar sesión</h1>
        <LoginButton />
      </div>
    );
  }

  //Después de que existe el user
  return (
    <div className="container">
      <h1>Bienvenido, {user.name}</h1>
      <p>Tu correo es: {user.email}</p>
      <LogoutButton />
    </div>
  );
};

export default App;
