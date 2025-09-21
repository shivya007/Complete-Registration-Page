const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require("../models/user.model.js");

const protect = asyncHandler(async (req, res, next) =>{
    
    try {
        // get jwt token from its cookies
        const token = req.cookies?.jwtToken || req.header("Authorization")?.replace("Bearer ", "");
    
        if(!token){
            return res.status(401).json({
                message: "Unauthorized - No Token Provided",
            })
        }
    
        // decode the jwt token
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
        if(!decodedToken){
            return res.status(401).json({
                message: "Unauthorized - Invalid Token",
            })
        }

    
        // get the user_id from the decodedToken
    
        const existingUser = await User.findById(decodedToken?.userId).select("-password");
   
        if(!existingUser){
            return res.status(401).json({
                message: "User not found",
            });
        }
    
        // Attach user object to the request;
    
        req.user = existingUser;
        next();

    } catch (error) {
        return res.status(500).json({
            message: error|| "Internal server error",
        });
    }

});

module.exports = {protect};