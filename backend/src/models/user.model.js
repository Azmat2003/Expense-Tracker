import mongoose from "mongoose";

// 1. Schema creation
const UserSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true
    },
    email : {
        type : String,
        required : true,
        trim : true,
        unique : true
    },
    password : {
        type : String,
        required : true,
        minLength : 6
    },
}, {timestamps : true});

// 2. Model creation using schema
const User = mongoose.model('User', UserSchema);
export default User;