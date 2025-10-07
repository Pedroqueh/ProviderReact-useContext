import { useState } from "react";
import type { User } from "../../interfaces/user.interface";
import { AuthContext } from "./auth-context";

interface Props {
  children?: React.ReactNode;
}

//2. Crear provider de autenticación
const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>(null);

  //Data del usuario hardcodeada
  const login = () => {
    setUser({
      name: "Pascal",
      email: "pascalito@gmail.com",
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
