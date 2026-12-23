import { useState } from "react"
import api from "../services/api";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import LoadingSpiner from "../components/LoadingSpiner";
export default function Login(){
    const[form,setForm]=useState(
        {
            
            email:"",
            password:""
        });
        const navigate =useNavigate();
        const[loading,setLoading] =useState(false);
        const[error,setError] = useState("");

        const handleSubmit = async(e)=>{
            e.preventDefault();
            setLoading(true);
            try {
                if( form.email==="" || form.password===""){
                    setError("All fields are required")
                    return
                }
                const response = await api.post("/auth/login",form);
                const token = response.data.token
                localStorage.setItem("token",token);
                toast.success("Login successfull directing to dashboard")
                setForm({                    
                    email:"",
                    password:""
                });
                navigate("/dashboard");
            } catch (error) {
                toast.error(error.response?.data?.message ||error.response?.data?.error ||error.message || "login failed");
                setError(error.respose?.data?.error || error.response?.data?.message||error.message)
                setForm(
                    {                    
                    email:"",
                    password:""
                });                
                
            }finally{
                setLoading(false)                
            }
        };

        return(
            <div className="bg-black h-screen flex justify-center items-center ">
                <div className="flex  flex-col p-2 w-md  text-center  border border-orange-400 rounded-sm shadow-lg shadow-yellow-800   ">

                    <p className="text-blue-400 text-2xl p-4">Welcome back</p>
                    {
                        error&&(
                            <p className="text-red-700 text-xl font-roboto">{error}</p>
                        )
                    }
                    
                    {
                            loading&&<LoadingSpiner/>
                        }
                    <form action="" className="p-6">
                        
                        <input type="email" 
                        value={form.email}
                        onChange={(e)=>setForm({...form,email:e.target.value})}
                        className="text-white w-full  rounded-xl px-6 py-3 bg-slate-900 mb-6 border-none outline-orange-400 focus:outline-2 "
                        required
                        placeholder="Email"/>

                        <br></br>

                        <input type="password"
                        value={form.password}
                        onChange={(e)=>setForm({...form,password:e.target.value})}
                        className="text-white w-full   rounded-xl px-6 py-3 bg-slate-900 mb-6 border-none outline-orange-400 focus:outline-2"
                        placeholder="Password" />
                        
                        <button 
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-orange-400 px-12 py-3 text-xl font-bold w-full  rounded-xl hover:bg-orange-500 transition-colors   disabled:bg-slate-600  disabled:text-slate-300"
                        >
                            {
                                loading?"Signing in... ":"Login"
                            }
                        </button>
                        
                    </form>
                     <Link to={"/register"} className="text-white text-lg hover:text-blue-400">Don't have an account? <span className="text-blue-400 hover:text-white">Register</span></Link>
              
                     </div>
                
            </div>
        )
}