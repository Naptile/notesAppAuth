import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { useState,useEffect } from "react";
import NoteCard from "../components/NoteCard";

export default function Dashboard(){
    const[user,setUser] = useState({});
    const[notes,setNotes] =useState([]);

    //getUser
    const fetchUser =async()=>{
        try {
            const response = await api.get("/auth/me");
            setUser(response.data);

        } catch (error) {
            toast.error(error.response?.data?.message||error.response?.data?.error||"failed to fetch user")
        }
    };
    
    //get all notes
    const fetchNotes =async()=>{
        try {
            const response = await api.get("/notes");
            setNotes(response.data);
        } catch (error) {
            toast.error(error.response?.data?.message||error.response?.data?.error||"failed to fetch notes")
        }
    };

    useEffect(()=>{
        fetchUser();
        fetchNotes();
    },[]);

    return(
        <div className="bg-black h-screen w-full">

            <Navbar user={user} />

            <div className="flex  ">
                 <div className="hidden md:flex fixed z-50 top-16 left-0 bg-gray-900 h-screen w-50  text-left text-white flex-col gap-4 p-4">
                    <p className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">All notes</p>
                    <p className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">New note</p>
                    <p className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300"> Notes</p>
                    <p className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">Pinned</p>
                    <p className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">Trash</p>
                    <button className="px-0 text-center py-2  bg-red-600 hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-red-800 transition duration-300">LogOut</button>
                 </div>

                    {/* right-side */}
                 <div className="text-white w-full p-4 h-full bg-black md:ml-50 ">
                    {/* search and Add button*/}
                    <div className="flex flex-col pt-25 lg:flex-row  lg:justify-center  lg:items-center  gap-4 p-4 whitespace-nowrap ">

                        <input type="text"
                        className="bg-gray-900 px-6 py-2 rounded-xl text-lg md:text-xl  lg:w-xl outline-orange-400 border-none focus:outline-2"
                        placeholder="Search notes..." />
                        
                       <button className="flex bg-blue-400  px-4 py-2 rounded-xl text-lg font-bold hover:bg-blue-500 transition-colors ">Search</button>

                        <button className="bg-orange-400 px-6 py-2 rounded-xl text-lg font-bold hover:bg-orange-500 transition duration-300">Add note +</button>
                        
                    </div>

                    {/* note cards */}                
                      
                       <div className="mb-0 "><NoteCard notes={notes}/></div>                     
                    
                    
                 </div>
       
            </div>
         </div>
    )
}