import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { useState,useEffect } from "react";
import NoteCard from "../components/NoteCard";
import { useNavigate } from "react-router-dom";
import CreateNoteModal from "../components/CreateNote"
import Profile from "./Profile";
export default function Dashboard(){
    const[user,setUser] = useState({});
    const[notes,setNotes] =useState([]);
    const[createNote,setCreateNote] =useState(false);
    
    const navigate =useNavigate();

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
            if(response.data.length===0){
                toast.message("No nots yet")
            }
            setNotes(response.data);
            
        } catch (error) {
            if(error.status!==404){
                toast.error(error.response?.data?.message||error.response?.data?.error||"failed to fetch notes")
       
            }
             }
    };


    // delete note
    const deleteNote = async(id)=>{
        try {
            const confirm = window.confirm("Are you sure you want to delete this action cannot be undone?");

            if(!confirm)return
            await api.delete(`/notes/deleteNote/${id}`,id);
            fetchNotes();
        } catch (error) {
            toast.error(error.response?.data?.message||error.response?.data?.error)
        }
    };

    useEffect(()=>{
        fetchUser();
        fetchNotes();
    },[]);


    //handle logout
    const  handleLogout=async()=>{
        try{
            const confirm = window.confirm("Are You sure you want to logout ?")
            if(!confirm)return

            localStorage.removeItem("token");

            navigate("/");
            
        }catch{
            toast.error("failed to logOut")
        }
    };

  
    return(
        <div className="bg-black h-screen w-full absolute">

            <Navbar user={user} handleLogout={handleLogout}   />

            <div className="flex  ">
                 <div className="hidden md:flex fixed z-50 top-16 left-0 bg-gray-900 h-screen w-50  text-left text-white flex-col gap-4 p-4">
                    <button className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">All notes</button>
                    <button
                    onClick={()=>setCreateNote(true)}
                     className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">New note</button>
                    <button className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300"> Notes</button>
                    <button className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">Pinned</button>
                    <button 
                    onClick={()=>navigate("/dashboard/profile")}
                    className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">Profile</button>
                    <button className="px-3 py-2  text-center hover:text-orange-400 text-lg mb-2 w-full border-none rounded-xl hover:bg-slate-700 transition duration-300">Trash</button>
                    <button className="px-0 text-center py-2  hover:bg-red-600 text-red-500 hover:text-white text-lg mb-2 w-full border-none rounded-xl hover:bg-red-800 transition duration-300">LogOut</button>
                 </div>

                    {/* right-side */}
                 <div className="text-white w-full p-4 h-full bg-black md:ml-50 ">
                    {/* search and Add button*/}
                    <div className="flex flex-col pt-25 lg:flex-row  lg:justify-center  lg:items-center  gap-4 p-4 whitespace-nowrap ">

                        <input type="text"
                        className="bg-gray-900 px-6 py-2 rounded-xl text-lg md:text-xl  lg:w-xl outline-orange-400 border-none focus:outline-2"
                        placeholder="Search notes..." />
                        
                       <button className="flex bg-blue-400  px-4 py-2 rounded-xl text-lg font-bold hover:bg-blue-500 transition-colors ">Search</button>

                        <button 
                        onClick={()=>setCreateNote(true)}
                        className="bg-orange-400 px-6 py-2 rounded-xl text-lg font-bold hover:bg-orange-500 transition duration-300">Add note +</button>
                        
                    </div>

                    {/* note cards */}                
                      {/* empty state */}
                       <div className="mb-0 ">
                            {
                                (notes.length===0)&&
                                    <div className="w-full flex justify-center  items-center bg-gray-900 p-4 border-b rounded-lg">
                                        <div className="flex flex-col gap-4 justify-center items-center text-slate-200 p-4 bg-slate-800 w:md md:w-lg border-t border-t-3 rounded-xl shadow-lg shadow-orange-200">
                                            <h1 className="text-xl md:text-6xl font-serif  text-blue-500">No notes yet</h1>
                                            <p className="text-slate-100 text-lg">Start by creating a new note </p>
                                            <button className="bg-gradient-to-r from-orange-400 to-slate-500 px-6 py-3 rounded-xl font-bold text-lg text-black hover:from-slate-500 hover:to-orange-400">Create note +</button>
                                            </div>
                                    </div>
                                
                            }

                        <NoteCard notes={notes} deleteNote={deleteNote}/>                        
                        
                        </div>          
                                      
                 </div>
                            {/* create note modal    */}
                       {createNote && (
                            <CreateNoteModal fetchNotes={fetchNotes} setCreateNote={setCreateNote}/>
                        
                       )}
                        {/* end of create note modal */}

                           

                       
            </div>
                       
                     
         </div>

         
    )
   
};