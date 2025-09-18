const mongoose = require("mongoose");
const { type } = require("os");

const users = new mongoose.Schema({
    firstname:String,
    lastname :String,
    password : String
});


const accountschema = new mongoose.Schema({
   user :{
    type : mongoose.Schema.Types.ObjectId,
    ref : "user",
    required :true
   },
   balance :{
    type : Number,
    required : true
   }

})



const user = mongoose.model("user",users);
const Account = mongoose.model("account",accountschema)

mongoose.connect("mongodb+srv://purnachandrasai14:1SoizkYcb1AQKLXb@cluster0.bd17l.mongodb.net/paytem2025")
.then(()=>{
    console.log("db is connected")
})
.catch((e)=>{
console.log("this is the error",e)
})

module.exports = {user ,Account}
