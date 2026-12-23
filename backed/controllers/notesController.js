const Note = require("../models/notes");
const User = require("../models/user");
//creat note
exports.createNote=async(req,res)=>{
    try {
        const{title,description}=req.body;

        if(!title||!description){
            return res.status(400).json("Title and description required");
        }

        const author = await User.findById(req.user).select("-password")

        if(!author){
            return res.status(401).json("Please Login to create a note");
        };

        const note = await Note.create({
            owner:author,
            title,
            description
        });

        res.status(200).json({
            message:"Note created Successfully",            
            note
        });

    } catch (error) {
        res.status(400).json({error:error.message});
    }
};

//get all notes
exports.getNotes=async(req,res)=>{
    try {
        const notes = await Note.find({owner:req.user});

        if(notes.length===0){
            return res.status(404).json({message:"notes not found"});
        };

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({error:error.message});
    }
};

//getNoteById
exports.getNoteById=async(req,res)=>{
    try {
        
        const note = await Note.findOne(
            {   
                _id:req.params.id,
                owner:req.user,               
            }
        );

        if(!note){
            return res.status(404).json({message:"Note not found"});
        };

        res.status(200).json(note);

    } catch (error) {
        res.status(500).json({error:error.message});
    }
};


//update note
exports.updateNote=async(req,res)=>{
    try {
        const{title,description}= req.body;
        const note =await Note.findOneAndUpdate(
            {
                owner:req.user,
                _id:req.params.id
            },
            {
                title,
                description
            },
            {
                new:true,
                runValidation:true
            }
        );

        if(!note){
            return res.status(404).json("Note not found");
        };

        res.status(201).json({
            message:"Note updated successfully",
            note
        });

    } catch (error) {
        res.status(500).json({error:error.message});
    }
};


//delete Note
exports.deleteNote=async(req,res)=>{
    try {
        const note = await Note.findOneAndDelete(
            {
                owner:req.user,
                _id:req.params.id
            }
        );

        if(!note){
            return res.status(404).json({message:"Note not found"});
        };

        res.status(200).json({message:"Note deleted successfully"});

    } catch (error) {
        res.status(500).json ({error:error.message});
    }
};


