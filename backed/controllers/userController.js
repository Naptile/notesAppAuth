const User = require("../models/user");
const bcrypt =require("bcrypt");
const jwt = require("jsonwebtoken");

//register User
exports.registerUser=async(req,res)=>{
    try {
        const{name,email,password}=req.body;

        const userExists = await User.findOne({email});

        if(userExists){
           return res.status(400).json({message:"User Already exists"});
        };

        const hashedPassword =await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            password:hashedPassword,
            email
        })

        return res.status(201).json({message:"user registered successfully",
           user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
                
            }}
        );
    } catch (error) {
        return res.status(500).json({error:error.message});
    }
};

//loginUser
exports.loginUser =async(req,res)=>{
    try {
        const {email,password} = req.body;
        const userExists =await User.findOne({email});
        if(!userExists){
            return res.status(404).json({message:"User not Found"})
        }
        const isMatch =await bcrypt.compare(password,userExists.password);;
        if(!isMatch){
            return res.status(401).json("Invalid Credentials")
        }

        const token = await jwt.sign(
            {id:userExists._id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )

        res.status(200).json({
            message:"Login Successfull",
            token
        })
    } catch (error) {
        return res.status(500).json({error:error.message});
    }
};

//updateUser
exports.updateUser =async(req,res)=>{
    try {
        const {name,password} = req.body;
        const hashedPassword = await bcrypt.hash(password,10);
        const user = await User.findOneAndUpdate(
            {
                _id:req.user
            },
            {
                name,
                password:hashedPassword
            },
            {
                new:true,
                runValidations:true
            }
        );

        if(!user){
            return res.status(404).json("User not found");
        };

        res.status(200).json({message:"Account updated successfully"});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
};


//delete user
exports.deleteUser = async(req,res)=>{
    try {
        const user =await User.findOneAndDelete({
            _id:req.params.id
        });
        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json("User deleted successfully");

    } catch (error) {
        res.status(500).json({error:error.message});
    };
};


//getCurrentUser
exports.getCurrentUser = async(req,res)=>{
    try {
        const user = await User.findById(req.user).select("-password");
        if(!user){
            return res.status(404).json({message:"User not found"});
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({error:error.message});
    }
};