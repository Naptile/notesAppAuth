const express=require("express");
const router =express.Router();
const {authMiddleware} =require("../middleware/authMiddleware")

const{getUsers,getUserById,deleteUser}=require("../controllers/adminController")

router.get("/users",authMiddleware,getUsers);
router.get("/user/:_id",authMiddleware,getUserById);
router.delete("/user/:_id",authMiddleware,deleteUser);

module.exports=router;