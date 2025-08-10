import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("glowcart_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem("glowcart_user", JSON.stringify(user));
    else localStorage.removeItem("glowcart_user");
  }, [user]);

  const login = (payload) => setUser(payload);
  const logout = () => setUser(null);
  const register = (payload) => setUser(payload);

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
