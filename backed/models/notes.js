const mongoose  = require("mongoose");
const User = require("./user");

const notesSchema = new mongoose.Schema({
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:User,
        required:true
    },

    title:{type:String,
        required:true,
        trim:true
    },

    description:{
        type:String,
        required:true,
        trim:true,
    }
});

const Notes =new mongoose.model("Notes",notesSchema);

module.exports = Notes;