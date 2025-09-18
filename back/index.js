const express = require("express");
const mongoose = require("mongoose")
const mainRoute = require("./routes/index")
const app = express()
const db = require("./db");
const cors = require("cors")

app.use(cors());
app.use(express.json());

app.use("/api/v1", mainRoute)

app.listen(3000,(req,res)=>{
    
    console.log("running .... ")
})


