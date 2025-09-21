const asyncHandler = require('express-async-handler');
const User = require("../models/user.model.js");
const { generateToken } = require('../utils/generateToken.js');

const registerUser = asyncHandler(async (req, res) =>{
    try {
        const {name, dob, email, password} = req.body;

        if(!name || !dob || !email || !password){
            return res.status(400).json({message: "All fields are required"});
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message: "user with this email already exists"});
        }
        const existingName = await User.findOne({ name });
        if (existingName) {
            return res.status(400).json({ message: "Username already taken, please choose another" });
        }

        const newUser = await User.create({name, dob, email, password});

        const JWTToken = generateToken(newUser._id, res);

        res.status(201).json({
            success: true,
            user: {
                name: newUser.name,
                dob: newUser.dob,
                email: newUser.email,
            },
            token: JWTToken,
            message: `${newUser.name} signed up successfully. `
        })
    } catch (error) {
        res.status(500).json({
            success: false, 
            message: error?.message || "error while signup the user",
        });
    }
});


const loginUser = asyncHandler(async (req, res) =>{
    try {
        const {name, password} = req.body;
        const user = await User.findOne({name});
        if(!user || !(await user.matchPassword(password))){
            return res.status(401).json({message: "Invalid email or password"});
        }

        const JWTToken = generateToken(user._id, res);
    
        return res.status(200).json({
            success: true,
            user: {
                name: user.name,
                dob: user.dob,
                email: user.email,
            },
            token: JWTToken,
            message: `${user.name} login successfully`,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error?.message || "error occuring while logging user",
        })
    }

});

const userDashboard = asyncHandler(async (req, res) =>{
    try {
        const users = await User.find({});
        console.log("All users: ", users);
        res.status(200).json({
            success: true,
            user: req.user,
            allUsers: users,
            message: `${req.user.name} authenticated successfully`,
        })
    } catch (error) {
        console.error("Error in userDashboard:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
    }
})


module.exports = {registerUser, loginUser, userDashboard};