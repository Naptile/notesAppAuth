const express=require("express");
const router =express.Router();
const {authMiddleware}=require("../middleware/authMiddleware");
const {createNote,getNotes,getNoteById,updateNote,deleteNote} = require("../controllers/notesController");

router.post("/notes/createNote",authMiddleware,createNote);

router.get("/notes/",authMiddleware,getNotes);

router.get("/notes/getNote/:id",authMiddleware,getNoteById)

router.put("/notes/updateNote/:id",authMiddleware,updateNote);

router.delete("/notes/deleteNote/:id",authMiddleware,deleteNote);

module.exports=router;
