import { BrowserRouter, Route, Routes } from "react-router-dom"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Profile from "./pages/Profile"
export default function App(){
  return(
    <div className="h-screen w-full bg-black">
      <BrowserRouter>
       <Routes>
        <Route path="/register" element={<Register/>}/>
        <Route path="/" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/dashboard/profile" element={<Profile/>}/>
       </Routes>
      </BrowserRouter>
    </div>
  )
}