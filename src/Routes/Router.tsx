import { createBrowserRouter,Navigate } from "react-router";
import Auth from "../Pages/Auth/Auth";
import Main from "../Pages/Main/Main";
import Notfound from "../Pages/Notfound/Notfound";
import Login from "../Components/Layouts/Login/Login";
import Signup from "../Components/Layouts/Signup/Signup";
import Posts from "../Components/Layouts/Posts/Posts";
import Profile from "../Components/Layouts/Profile/Profile";
import { ProtectedRouting, ProtectedRoutingloggedin } from "./ProtectedRouting";
import PostDetails from "../Pages/PostDetails/PostDetails";

export const routes = createBrowserRouter([
    
{ path: "", element: <ProtectedRouting><Navigate to="/home/feeds" replace /></ProtectedRouting> , },
{path:"home",element: <ProtectedRouting><Main/></ProtectedRouting>,children:[
    {path:"feeds",element:<ProtectedRouting><Posts/></ProtectedRouting>},
    {path:"profile",element:<ProtectedRouting><Profile/></ProtectedRouting>},
    {path:"postdetails/:id",element:<ProtectedRouting><PostDetails/></ProtectedRouting>}
]},
{path:"auth",element:<ProtectedRoutingloggedin><Auth/></ProtectedRoutingloggedin>,children:[
    
    {index:true ,Component:Login},
    {path:"login",Component:Login},
    {path:"signup",Component:Signup}

]},
{path:"*",Component:Notfound},

])