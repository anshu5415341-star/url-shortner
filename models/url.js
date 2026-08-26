const mongoose=require("mongoose");
const urlSchema= new mongoose.Schema({
 originalUrl: {
        type: String,
        required: true,
        trim:true  
        //removes trailing and leading spaces
        //then store
    },

    shortCode: {
        type: String,
        required: true,
        unique: true,
        trim:true
    },

    clicks: {
        type: Number,
        default: 0,
        min:0
        //min value can be 0
    },
    expiresAt:{
        type:Date,
         index: { expires: 0 }
         //MongoDB's TTL (Time to live) monitor sees that:expiresAt <= current time
         // and removes that document automatically (takes time).
         //expires: 3600  Delete 3600 seconds AFTER the expiresAt value
    }
},
{timestamps:true} 
);

const Url= mongoose.model("Url",urlSchema);
module.exports=Url;
