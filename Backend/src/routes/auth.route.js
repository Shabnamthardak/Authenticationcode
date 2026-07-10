const express = require("express")
const authRouter = express.Router();
const userModel = require("../models/auth.model")
authRouter.post("/register", async(req, res)=>{
    const{email, name, password} = req.body;
    const isUserAlreadyExist = await userModel.findOne({email})
    if(isUserAlreadyExist){
        return res.status(400).json(
            {
                message: "User with this email already exists"
            })
    }
    const user = await userModel.create({name, email, password})
    const token = jwt.sign({
        id : user.id,
        email : user.email
    }, process.env.JWT_SECRET)
    req.cookie("token", token)
    res.status(201).json({
        message : "User created successfully",
        user
    })
})
module.exports = authRouter;