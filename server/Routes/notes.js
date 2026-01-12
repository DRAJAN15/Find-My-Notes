const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary");
const router = express.Router();
const NotesController = require("../Controllers/NotesController");

let storage = multer.diskStorage({
    destination : function (req,file,cb){
        const destinationPath = "./files";
        cb(null,destinationPath);
    },
    filename:function (req,file,cb){
        const uniqueSuffix = Date.now();
        cb(null,uniqueSuffix+file.originalname);
    }
})

let upload = multer({
    storage : storage
});

router.post("/upload",upload.single("file"),NotesController.uploadNote);
// router.post("/getFiles",upload.single("file"),NotesController.getNotes);
// router.post("/getFiles/:id",upload.single("file"),NotesController.getNotesById);

module.exports = router;