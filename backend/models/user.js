const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            require:true,
            trim:true,
            maxLength:50
        },

        email:{
            type:String,
            require:true,
            unique:true,
            lowercase:true,
            trim:true
        },

        passwordHash:{
            type:String,
            required:true,
            select:false
        },

        bio:{
            type:String,
            default:"",
            maxLength:160
        }
    },
    {
        timestamps:true
    }
);

const User = mongoose.model("User",userSchema)

module.exports = User;
