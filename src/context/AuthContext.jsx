import { createContext, useContext, useMemo, useState } from "react";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("mahadev_user");
    return saved ? JSON.parse(saved) : null;
  });
  const login = (data) => {
    localStorage.setItem("mahadev_token", data.token);
    const nextUser = { userId: data.userId, name: data.name, email: data.email, role: data.role };
    localStorage.setItem("mahadev_user", JSON.stringify(nextUser));
    setUser(nextUser);
  };
  const logout = () => {
    localStorage.removeItem("mahadev_token");
    localStorage.removeItem("mahadev_user");
    setUser(null);
  };
  const value = useMemo(() => ({ user, login, logout, isAdmin: user?.role === "ADMIN" }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
