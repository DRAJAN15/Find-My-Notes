const express = require("express");
const cloudinary= require("cloudinary");
const dotenv = require("dotenv")
const multer = require("multer");
const authController = require("../Controllers/AuthController");

const router = express.Router();
dotenv.config();
cloudinary.config({
    cloud_name : process.env.CLOUDINARY_NAME,
    api_key : process.env.CLOUDINARY_API_KEY,
    api_secret : process.env.CLOUDINARY_API_SECRET

})

const storage = multer.diskStorage({
    destination : function (req,res,cb){
        const destinationPath = "./images";
        cb(null,destinationPath);
    },
    filename:function (req,file,cb){
        const uniqueSuffix = Date.now();
        cb(null,uniqueSuffix+file.originalname);
    }
})

const upload = multer({
    storage : storage
});


//signup
router.post("/signup",upload.single("profileImage"),authController.signup);



//login
router.post("/login", authController.login);
module.exports = router;