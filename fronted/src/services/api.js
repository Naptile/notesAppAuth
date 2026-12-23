import  axios  from "axios";

const api = await axios.create({
    baseURL:"http://localhost:5000/api"
});


//request interceptor
api.interceptors.request.use((config)=>{

    const token =localStorage.getItem("token");

    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

//response interceptor
api.interceptors.response.use((response)=>{
    return response
},
(error)=>{
    if(error.response?.status===401){
        localStorage.removeItem("token");
        window.location.href= "/"
    }return Promise.reject(error);
});

export default api