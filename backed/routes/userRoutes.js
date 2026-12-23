const express = require("express");
const router  = express.Router();
const {authMiddleware} = require("../middleware/authMiddleware")
const {
    registerUser,
    loginUser,
    deleteUser,
    getCurrentUser,
    updateUser
} = require("../controllers/userController");

router.post("/register",registerUser);
router.post("/login",loginUser)
router.delete("/deleteUser/:id",authMiddleware,deleteUser);
router.post("/updateUser",authMiddleware,updateUser)
router.get("/me",authMiddleware,getCurrentUser);
module.exports =router