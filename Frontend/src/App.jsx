import React from 'react'
import MainRoutes from './Routes/MainRoutes'
import { Toaster } from "react-hot-toast";
import Nav from './components/Nav'
const App = () => {


  return (
    <div>
      <MainRoutes/>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  )
}

export default App