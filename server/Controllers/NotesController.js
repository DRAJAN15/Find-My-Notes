const express = require("express");
const multer = require("multer");
const dotenv = require("dotenv");
const Notes = require("../Models/Notes");
const path = require("path");

dotenv.config();

const uploadNote = async (req,res)=>{
try {
    const fileName = req.body.file;
    const fileDescription = req.body.fileDescription;
    const tags = req.body.tags;
    const file = req.file.filename;
    const uploadedBy = req.body.uploadedBy;
    const NewFile = new Notes({
        fileName  : fileName,
        fileDescription : fileDescription,
        tags : tags,
        files : file,
        uploadedBy : uploadedBy

    })
    await NewFile.save();
    res.send({status : "ok"}) ;

    } catch (error) {
    res.status(400).send({error : error.message});
    console.log(error);
}    
}

const getNotes = async (req,res)=>{
    try {
        const {title,tag} = req.query;
        const query ={}

        if(title){
            query.fileName = {$regix : title,
            $options : "i" 
        };
    };

    if(tag){
        query.tag = {
            $regix : tag,
            $options : "i"
        };
    };

    const data = await Notes.find(query);
    res.send({data : data});

    } catch (error) {
        console.log(error)
    }
}


const getNotesById = async (req,res)=>{
    try {
        const userId = req.params.id;
        await Notes.find({uploadedBy : userId
        }).then(data=>{
            res.send({data : data});
        })
    } catch (error) {
        console.log(error);
    }

}
module.exports = {uploadNote,getNotes,getNotesById};