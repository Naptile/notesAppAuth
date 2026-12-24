import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user,handleLogout }) {
    
    const userName = user.name?.trim() || "User";
    const fname = userName[0].toUpperCase();

    const[time,setTime]=useState(new Date());

    const hours =String(time.getHours()).padStart(2,"0");
    const minutes =String(time.getMinutes()).padStart(2,"0");
    const seconds =String(time.getSeconds()).padStart(2,"0");
    const day =String(time.getDate()).padStart(2,"0");
    const month =String(time.getMonth()+1).padStart(2,"0");
    const year =String(time.getFullYear()).slice(-2);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setTime(new Date());
        },1000);

        return()=>clearInterval(interval);
    },[]);
       

    return(
        <div className="flex  fixed top-0 left-0 z-50 items-center w-full justify-between  bg-gray-900 border-b border-b-slate-800 ">
            
                <div className="p-4 text-white ">
                    <Link to="/dashboard" className="font-serif text-lg md:text-2xl lg:text-4xl bg-gradient-to-r from-orange-400 to-orange-700 bg-clip-text text-transparent">Dashboard</Link>
                </div>

                <div className="flex flex-wrap gap-4 items-center justify-center  p-4">
                    <p className="hidden md:flex text-white text-xl font-serif">Welcome Back, {userName}!</p> 

                    <button 
                    onClick={handleLogout}
                    className="text-red-600 font-serif text-md md:text-xl rounded-lg bg-black/50 hover:bg-black/70 px-3 py-2">
                    LogOut</button>

                    <p className="hidden md:block text-white text-lg font-roboto ">{day}/{month}/{year} </p>
                    <p className="text-orange-400 text-lg md:text-xl font-serif  ">{hours}:{minutes}:{seconds}</p>
                </div>

                <div className="flex flex-col justify-center items-center gap-1 p-2">
                    <Link to={"/dashboard/profile"}>
                    <div  className="flex justify-center items-center text-orange-400 h-5 md:h-10 w-5 md:w-10 rounded-full bg-black text-2xl text-bold p-4">
                        {fname}                
                    </div>

                    </Link>
                    <p className="hidden md:block text-sm text-orange-400">{user.email}</p>
                </div>
              
           
        </div>
    )
}