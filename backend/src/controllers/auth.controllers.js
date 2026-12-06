import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const signup = async (req, res)=>{
    try{
        // 1. extract data
        const {name, email, password} = req.body;

        // 2. Check in DB, already user exist or not
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(409).json({
                message : "User already exists"
            })
        }

        // 3. Password Hashing
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Saving user in DB with hashed pwd
        // create or save also fine
        const newUser = await User.insertOne({name, email, password : hashedPassword})

        // 5. response
        return res.status(201).json({
            message : "User created succesfully"
        })
    }
    catch(err){
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export const login = async (req, res)=>{
    try{
        // 1. extract email, password
        const {email, password} = req.body;

        // 2. check user in DB
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({
                message : "User does not exist"
            })
        }

        // 3. verify password
        const hashedPassword = existingUser.password;
        const result = await bcrypt.compare(password, hashedPassword);
        if(!result){
            return res.status(401).json({
                message : "Invalid password"
            })
        }

        // 4. generate jwt
        const payload = {id : existingUser._id}
        const token = jwt.sign(payload, process.env.JWT_SECRET_KEY);

        // 5. Attach it to cookies
        // 1. httpOnly : does not allow JS
        // 2. sameSite : 'none'
        // 3. secure   : local dev => false, prod => true
        res.cookie('token', token, {
            httpOnly : true,
            sameSite : 'none',
            secure : false
        })

        // 6. send response
        return res.status(200).json({
            message : "Logged In successfully"
        })
    }
    catch(err){
        return res.status(500).json({
            message : "Internal Server Error"
        })
    }
}

export const logout = async (req, res)=>{
    try{
        // 1. token is present in cookie

        // 2. clear token in cookie
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "none",
        });

        // 3. send response
        return res.status(200).json({
            message : "User logged Out succesfully"
        })
    }
    catch(err){
        return res.status(500).json({
            message : "Server error"
        })
    }
}

export const getMe = async (req, res)=>{
    try{
        // 1. user payload data from req
        const user = req.user;
        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
        }

        // 2. find user in DB
        const userDB = await User.findById(user.id);

        // 3. send res
        return res.status(200).json({
            message : "success",
            data : userDB
        })
    }   
    catch(err){
        return res.status(500).json({
            message : "Server error"
        })
    }
}

// export {signup, login, logout, getMe};