const express = require("express");
require("dotenv").config();
const cors =require("cors");
const app =express();
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const adminRoutes= require("./routes/adminRoutes");
const notesRoutes= require("./routes/notesRoutes");

connectDB();

app.use(cors());

app.use(express.json());

app.get("/",async(req,res)=>res.json("Api server running"));

app.use("/api/auth",userRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api",notesRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`))


