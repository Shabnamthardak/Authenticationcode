const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        unique :[true, "with this name account already exist"]
    },
    email : {
        type : String,
        unique : [true, "With this email account already exists"]
    },
    password : {
        type :String
    }

})
const userModel = mongoose.model("user", userSchema);
module.exports = userModel;