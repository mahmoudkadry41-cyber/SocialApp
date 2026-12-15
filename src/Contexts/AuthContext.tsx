import { createContext, useState, type ReactNode } from "react";

export type authType = {
  token :string|null,
  SetTokenData: (data:string)=> void,
  removeToken: ()=> void,
}

export const AuthContext = createContext<authType|null>(null);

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
