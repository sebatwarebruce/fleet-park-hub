import { createContext, useContext, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("transitpro_user") || "null"));
  const [token, setToken] = useState(() => localStorage.getItem("transitpro_token"));

  const persistSession = (payload) => {
    localStorage.setItem("transitpro_token", payload.token);
    localStorage.setItem("transitpro_user", JSON.stringify(payload.user));
    setToken(payload.token);
    setUser(payload.user);
  };

  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    persistSession(response.data);
    return response;
  };

  const register = async (values) => {
    const response = await api.post("/auth/register", values);
    persistSession(response.data);
    return response;
  };

  const logout = () => {
    localStorage.removeItem("transitpro_token");
    localStorage.removeItem("transitpro_user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, token, isAuthenticated: Boolean(token), login, register, logout }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
