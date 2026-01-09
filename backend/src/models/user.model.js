const mongoose = require('mongoose');

const user = new mongoose.Schema({
    name: {
        type:String,
        required:true,
    },
    email: {
        type:String,
        required:true,
        unique:true,
    },
    password: {
        type:String,
        required:true,
    },
    department: {
        type:String,
        required:true,
    },
    isadmin: {
        type:Boolean,
        default:false,
    },
},
{
    timestamps:true,
})

const usermodel = mongoose.model('user', user);

module.exports = usermodel;