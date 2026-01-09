const usermodel = require('../models/user.model');
const leavemodel = require('../models/leave.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


async function registeruser(req,res) {
    const {name,email,password,department} = req.body;
    const isexist = await usermodel.findOne({email});
    if(isexist) {
        return res.status(400).json({message:'user already exists'});

    }
    const hash = await bcrypt.hash(password,10);
    const newuser = await usermodel.create({
        name,
        email,
        password:hash,
        department,
        isadmin: false,
    });
    const token = jwt.sign({id:newuser._id},
        process.env.JWT_SECRET
    );
    res.cookie('token', token);
    res.status(201).json({
        message:'user registeres succcessfully',
        token,
        user: {
            _id: newuser._id,
            name: newuser.name,
            email: newuser.email,
            isadmin: newuser.isadmin,
        },
    });
}

async function loginuser(req,res) {
    const {email,password} = req.body;
    const user = await usermodel.findOne({email});
    if(!user){
        return res.status(400).json({
            message:'user does not exist',
        });
    }
    const ismatch = await bcrypt.compare(password,user.password);
    if(!ismatch) {
        return res.status(400).json({
            message:'inavalid password',
        });
    }
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET);
    res.cookie('token', token)
    res.status(200).json({
        message: 'user logged in successfully',
        token,
        user: {
            _id: user._id,
            name: user.name,
            email:user.email,
            isadmin: user.isadmin,
        },
    })
}

async function logoutuser(req, res){
    res.clearCookie('token');
    res.status(200).json({
        message: 'user logout successfully',
    })
}

async function postleave(req,res) {
    const {userid, startdate,enddate,reason} = req.body;
    const newleave = await leavemodel.create({
        userid,
        startdate,
        enddate,
        reason,
        status: 'pending',
    });
    res.status(201).json({
        message: 'leave application submitted successfuly',
        leave: newleave,
    }); 
}

async function getleave(req,res) {
    const userId = await usermodel.findById(req.parameters.userid);
    const leave = await leavemodel.find({userid: userId});

    res.status(200).json({
        message: 'leave fetch',
        leave: {
            userId,
            leave,
        },
    })
}

module.exports = {
    registeruser,
    loginuser,
    logoutuser,
    postleave,
    getleave,
}