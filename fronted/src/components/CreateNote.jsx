import { useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
export default function CreateNote({fetchNotes ,setCreateNote}){
    const[form,setForm]=useState({
        title:"",
        description:""
    });

    const handleCreateNote =async(e)=>{
        e.preventDefault();
        try {
            await api.post("/notes/createNote",form);
            toast.success("Note Created Successfully");  
            fetchNotes()          
            setForm({
                title:"",
                description:""
            });
            setCreateNote(false);

        } catch (error) {
            toast.error(error.response?.data?.meessage||error.response?.data?.error);
        }
    };
    return(
        <div className=" flex w-full h-screen bg-slate-400 opacity-90 fixed  mt-0 z-50 absolute justify-center items-center">
                            <div className="w-full md:w-1/2 lg:w-1/3 shadow-lg border  border-slate-400 bg-black rounded-xl ">
                                <div className="relative fixed t">
                                    <button 
                                    type="button"
                                    onClick={()=>setCreateNote(false)}
                                    className="bg-blue-400 px-5 py-2 rounded absolute top-2 mt-[-30px] right-0 text-white  hover:bg-blue-500 transition duration-300">
                                        Exit
                                    </button>
                                </div>
                                <h1 className="text-blue-500 text-center text-xl md:text-2xl  p-2 ">Create Note</h1>
                                <form className="p-6 opacity-100" onSubmit={handleCreateNote}>
                                    <input type="text"
                                    value={form.title}
                                    onChange={(e)=>setForm({...form,title:e.target.value})}
                                    className="bg-gray-600  focus:outline-none focus:border-blue-400 hover:bg-gray-500 text-white w-full px-6 py-2 border rounded-xl border mb-4 border-orange-400 border-4"
                                    placeholder="title"
                                    />

                                    <textarea type="text"
                                    value={form.description}
                                    onChange={(e)=>setForm({...form,description:e.target.value})}
                                    className="bg-gray-600 text-white min-h-40 px-6 py-2 focus:outline-none focus:border-blue-400 w-full hover:bg-gray-500  rounded-xl border border-orange-400 border-4"
                                    placeholder="description"
                                    />
                                </form>
                                <div className="p-4 flex gap-4 justify-between ">
                                    <button 
                                    type="submit"
                                    onClick={handleCreateNote}
                                    className="bg-orange-400 rounded px-6 py-2 hover:bg-orange-500 transition duration-300 text-lg font-bold text-black">
                                        Create
                                    </button>
                                    
                                </div>
                            </div>
                        </div>
    )
}