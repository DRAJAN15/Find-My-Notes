const express = require("express");
const User = require("../Models/User");
const dotenv = require("dotenv");
const cloudinary = require("cloudinary");
const bcrypt = require("bcrypt");

dotenv.config();


//sign up

const signup = async (req,res)=>{
   try{
        let {firstName,lastName,userBio,userEmail,userMobile,userName,userPassword} = req.body;
        
        //find if users exist 
        const existingUser = await User.findOne({userEmail});
        if(existingUser){
                        return res.status(401).send("User already exists with this email");
        }

        // check 
       if(!req.file){
                return res.status(400).json({error : "no profile image provided"});
       }

       const result = await cloudinary.uploader.upload(req.file.path);
       console.log(result)


       //hashing password
       const password = userPassword;
       const saltRound = 10;
       const salt = await bcrypt.genSalt(saltRound);
       const encryptedPassword = await bcrypt.hash(password,salt);
       console.log("requested body : ",req.body);

       const newUser = new User({
        firstName,
        lastName,
        userBio,
        userEmail,
        userMobile,
        userName,
        userPassword : encryptedPassword,
        profileImage : result.secure_url
       })

       await newUser.save();
       return res.status(200).json({
        status : "ok",
        user: newUser
       })
        

   } catch(error){
    res.status(404).json({error : error.message})
    console.log(error);

   }
}

//login
const login = async (req,res)=>{
try{
    let {userEmail,userPassword} = req.body;
    const user = await User.findOne({ userEmail });
    if (!user) {
        return res.status(401).json({ status: "error", getUser: false });
    }

    const matchPassword = await bcrypt.compare(userPassword, user.userPassword);
    if (matchPassword) {
        return res.status(200).json(user);
    }

    return res.status(401).json({ status: "error", getUser: false });
}catch(error){
    res.status(400).json({ error: error.message });
}
}
module.exports = { signup, login };
