import { createContext, useEffect, useState, type ReactNode } from "react";
import { jwtDecode } from "jwt-decode";
export type authType = {
  token :string|null,
  SetTokenData: (data:string)=> void,
  removeToken: ()=> void,
  userId:string
}

export const AuthContext = createContext<authType|null>(null);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<null | string>(() => localStorage.getItem("token"));
  const [userId, setUserId] = useState<null | string>();

  function SetTokenData(tokendata: string) {
    localStorage.setItem("token", tokendata);
    setToken(tokendata);
    
  }

  useEffect(()=>{
    if(localStorage.getItem("token")){
    setUserIdData(localStorage.getItem("token"))
    
    }
  },[])

  function setUserIdData(token){
    const data = jwtDecode(token)
    console.log ("Decoded",data)
    setUserId(data.user)
  }


  function removeToken() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, SetTokenData,removeToken,userId }}>
      {children}
    </AuthContext.Provider>
  );
}
