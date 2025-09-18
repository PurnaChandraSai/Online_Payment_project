const express = require("express");
const zod = require("zod")
const router = express.Router();
const { user, Account } = require("../db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const authmiddleware = require("../middleware");
const JWT_SECRET = require("../config")

const zodsignup = zod.object({
    firstname: zod.string(),
    lastname: zod.string(),
    password: zod.string()
})


router.post("/signup", async (req, res) => {

    const { success, data } = zodsignup.safeParse(req.body);

    if (!success) {
        return res.send("incorrect inputs");
    }

    const existeduser = await user.findOne({ firstname: data.firstname });

    if (existeduser) {
        return res.send("with same firstname there is a user")
    }


    const password = data.password;
    const salt = 10;

    const hash = await bcrypt.hash(password, salt);

    console.log(hash)

    const userdata = await user.create({
        firstname: data.firstname,
        lastname: data.lastname,
        password: hash
    })

    if (!userdata) {
        return res.send("the user is not created")
    }

    const userId = userdata._id

    //-------------- account balance ---------------------

    const info = await Account.create({
        user: userId,
        balance: 1 + Math.random() * 10000
    })

    console.log(info)
    // ---------------------------------------------------


    const token = jwt.sign({ userId }, JWT_SECRET);

    if (token) {
        return res.json({ token: token })

    }


})



router.post("/signin", async (req, res) => {

    const userdata = zod.object({
        firstname: zod.string(),
        password: zod.string()
    })

    const { success, data } = userdata.safeParse(req.body);
    
   const password = data.password
    console.log(password);

    if (!success) {
        return res.send("inputs are wrong ")
    }

    const existinguser = await user.findOne({
        firstname: data.firstname,
        password: data.password
    })

    if (existinguser) {
        const token = jwt.sign({ userId: existinguser._id }, JWT_SECRET);

        res.header("authorization", token);

        res.json({
            token: token
        })

    }
    else {
        res.send("user is not exists")
    }

})




const zodupdate = zod.object({
    firstname: zod.string().optional(),
    lastname: zod.string().optional(),
    password: zod.string().optional()
})


router.put("/update", authmiddleware, async (req, res) => {

    const { success } = zodsignup.safeParse(req.body);

    if (!success) {
        return res.send("  incorrect inputs ")
    }

    const userpresent = await user.findOneAndUpdate(
        { _id: req.userId },
        req.body,
        { new: true }
    );

    console.log(userpresent)
    res.send(" successfully updated ")

})


router.get("/bulk", async (req, res) => {

    const filter = req.query.filter || "";

    const userdata = await user.find({
        $or: [{
            firstname: { "$regex": filter }
        },
        {
            lastname: { "$regex": filter }
        }]
    })

    res.json({
        users: userdata.map(user => ({
            username: user.username,
            firstname: user.firstname,
            lastname: user.lastname,

            userId: user._id

        }))
    })
});


router.get("/signeduser", authmiddleware, async (req, res) => {

    const signeduser = await user.findOne({
        _id: req.userId
    })

    res.send(signeduser)
})

module.exports = router