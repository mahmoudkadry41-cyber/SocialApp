import { createContext, useEffect, useState, type ReactNode } from "react";
import { set } from "zod";

export const AuthContext = createContext();

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<null | string>(() =>
    localStorage.getItem("token"),
  );

  function SetTokenData(tokendata: string) {
    localStorage.setItem("token", tokendata);
    setToken(tokendata);
  }

  function removeToken() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, SetTokenData,removeToken }}>
      {children}
    </AuthContext.Provider>
  );
}
