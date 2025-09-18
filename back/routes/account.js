const express = require("express");
const router = express.Router();
const authmiddleware = require("../middleware");
const {  Account } = require("../db");
const { mongoose } = require("mongoose");

router.get("/balance",authmiddleware ,async (req,res)=>{

    console.log("req.userId",req.userId);

    const usersdata = await Account.findOne({
        user : req.userId 
    });

    res.json({balance : usersdata.balance})
})


router.post("/transfer", authmiddleware, async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    
    console.log("Updating user with ID:", req.userId);

    try {
        const { amount, to } = req.body;

        // Find sender's account using userId
        const account1 = await Account.findOne({ user: req.userId }).session(session);

        if (!account1 || account1.balance < amount) {
            await session.abortTransaction();
            return res.status(400).json({ message: "Insufficient balance" });
        }

        // Find recipient's account using userId
        const toaccount = await Account.findOne({ user: to }).session(session);

        if (!toaccount) {
            await session.abortTransaction();
            return res.status(400).json({ message: "Invalid user" });
        }

        // Deduct balance from sender
        await Account.updateOne({ user: req.userId }, { $inc: { balance: -amount } }).session(session);

        // Add balance to recipient
        await Account.updateOne({ user: to }, { $inc: { balance: +amount } }).session(session);

        await session.commitTransaction();
        res.send("Transfer successful");
    } catch (err) {
        await session.abortTransaction();
        res.status(500).json({ message: "Something went wrong", error: err.message });
    } finally {
        session.endSession();
    }
});


module.exports = router


