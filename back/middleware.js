
const jwt = require("jsonwebtoken")
const JWT_SECRET = require("./config");


const authmiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

   
    if (!authHeader || !authHeader.startsWith("Bearer ")){

        return res.send(" you have to login first ");

    }

    const token = authHeader.split(' ')[1];

    try {
        const decode = jwt.verify(token, JWT_SECRET);
        
        console.log("decoded Thing",decode);

        req.userId = decode.userId;
       
        next()
    }
    catch (err) {
        return res.status(403).send(" Some problem in the token ")
    }


}

module.exports = authmiddleware;