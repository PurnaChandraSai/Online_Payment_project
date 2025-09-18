const express = require("express");
const userRoute= require("./user");
const accountRouter= require("./account")

const Router = express.Router();

Router.use("/user",userRoute)
Router.use("/accounts",accountRouter)


module.exports = Router