const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoute = require("./Routes/auth");
const noteRoute = require("./Routes/notes")

const app = express();

const port = 6969;

dotenv.config();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/auth",authRoute);
app.use("/notes",noteRoute)

mongoose.connect(process.env.mongo_url)
    .then(() => console.log("connection successful"))
    .catch((error) => console.log(error));

app.get("/",(req,res)=>{
    res.send("app is running")

})




app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})