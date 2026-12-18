import { RouterProvider } from "react-router";
import "./App.css";
import { routes } from "./Routes/Router";
import { Toaster } from "react-hot-toast";
import { AuthContextProvider } from "./Contexts/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

function App() {
const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <Toaster />

        <RouterProvider router={routes} />
      </AuthContextProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
