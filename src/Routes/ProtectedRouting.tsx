import { useContext, type ReactNode } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import { Navigate } from "react-router";


export function ProtectedRouting({children}:{children:ReactNode}){
   const {token} = useContext(AuthContext)
    if(token){
        return children
    }else{
        return <Navigate to="/auth/login" replace />
    }
}

export function ProtectedRoutingloggedin ({children}:{children:ReactNode}){
    const {token} = useContext(AuthContext)
    if(token){
        return <Navigate to="/home/feeds" replace />
    }else{
        return children
    }

}