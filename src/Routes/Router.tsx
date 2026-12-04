import { createBrowserRouter,Navigate } from "react-router";
import Auth from "../Pages/Auth/Auth";
import Main from "../Pages/Main/Main";
import Notfound from "../Pages/Notfound/Notfound";
import Login from "../Components/Layouts/Login/Login";
import Signup from "../Components/Layouts/Signup/Signup";
import Posts from "../Components/Layouts/Posts/Posts";
import Profile from "../Components/Layouts/Profile/Profile";

export const routes = createBrowserRouter([
{ path: "", element: <Navigate to="/auth/login" replace />, },
{path:"home",Component:Main,children:[
    {path:"feeds",Component:Posts},
    {path:"profile",Component:Profile},
]},
{path:"auth",Component:Auth,children:[
    
    {index:true ,Component:Login},
    {path:"login",Component:Login},
    {path:"signup",Component:Signup}
]},
{path:"*",Component:Notfound}
])