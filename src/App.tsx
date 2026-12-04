import { RouterProvider } from "react-router";
import "./App.css";
import { routes } from "./Routes/Router";
import toast, { Toaster } from 'react-hot-toast';


function App() {
  return (
    <>
      <Toaster />

      <RouterProvider router={routes} />
    </>
  );
}

export default App;
