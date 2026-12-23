const User = require("../models/user");

exports.getUsers=async(req,res)=>{
    try {

        const user =await User.findById(req.user).select("-password");

        if(user.role!=="admin"){
            return res.status(401).json("🚫Forbidden!! Only admins can access this site");    
        }
        
        const users = await  User.find().select("-password");

        if(users.length === 0){
            return res.status(404).json({
                message:"No user found"
            });
        }
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({error:error.message})
    }
};


exports.getUserById=async(req,res)=>{
    try {
        const user = await User.findById(req.params);
        if(!user){
            return res.status(404).json("User not found")
        };
        res.status(200).json(user)
    } catch (error) {
        res.status(400).json({error:error.message});
    }
};

exports.deleteUser =async(req,res)=>{
    try {
        const user = await User.findByIdAndDelete(req.params);
        if(!user){
            return res.status(404).json("user not found")
        }

        res.status(200).json(` ${user.name} Deleted successfully`);
    } catch (error) {
        res.status(400).json({error:error.message});
    }
};

