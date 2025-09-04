// context/AuthContext.jsx
import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [pendingProduct, setPendingProduct] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser, pendingProduct, setPendingProduct }}>
      {children}
    </AuthContext.Provider>
  );
};
