import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";


export default function Profile(){
    const[user,setUser] = useState({});
      //getUser
    const fetchUser =async()=>{
        try {
            const response = await api.get("/auth/me");
            setUser(response.data);

        } catch (error) {
            toast.error(error.response?.data?.message||error.response?.data?.error||"failed to fetch user")
        }
    };
    useEffect(()=>{
        fetchUser();
    },[])

    const fname =user.name?.trim()?.charAt(0)?.toUpperCase() || "U";
    
    return(
         
                     <div className=" flex h-full w-full   justify-center items-center">
                        <Navbar user={user} />
                        <div className="flex  flex-col p-4 justify-center items-center text-black bg-white rounded-lg w-full md:w-1/2 lg:w-1/3 text-center text-xl bg-red-700">
                            <Link to="/dashboard" className="font-serif text-lg md:text-2xl lg:text-4xl bg-gradient-to-r from-orange-400 to-orange-700 bg-clip-text text-transparent">Dashboard ↩</Link>

                            <div className="h-20 w-20 rounded-full text-blue-500  bg-black flex  text-4xl font-bold justify-center items-center mb-4">{fname}</div>

                            <p className="text-lg text-orange-400 font-bold"></p>

                            <div className="bg-slate-200 rounded-lg w-full flex flex-col p-4 gap-4 justify-center text-left">
                                <h1 className="text-black text-2xl text-left font-bold">Profile</h1>
                                <p className="w-full flex border rounded-xl px-4 py-2">Name : <span className="flex-1 bg-red-300  text-black"> {user.name}</span></p>
                                <p className="w-full flex border rounded-xl px-4 py-2">Email : <span className="flex-1 bg-red-300  text-black"> {user.email}</span></p>
                            </div>

                            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 mt-4">Edit Profile</button>
                        </div>
                    </div> 

                    
    )
}