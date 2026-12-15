import { RouterProvider } from "react-router";
import "./App.css";
import { routes } from "./Routes/Router";
import toast, { Toaster } from 'react-hot-toast';
import { AuthContextProvider } from "./Contexts/AuthContext";


function App() {
  return (
    

    <AuthContextProvider>

      <Toaster />

      <RouterProvider router={routes} />

    </AuthContextProvider>

    
  );
}

export default App;
