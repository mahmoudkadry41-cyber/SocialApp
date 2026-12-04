
import { RouterProvider } from 'react-router'
import './App.css'
import { routes } from './Routes/Router'
 

function App() {
  

  return (
    <>
    <RouterProvider router={routes}/>
    </>
  )
}

export default App
