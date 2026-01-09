const express = require('express');
const usercontrollers = require('../controllers/user.controllers');

const router = express.Router();


router.post('/register', usercontrollers.registeruser);
router.post('/login', usercontrollers.loginuser);
router.get('/logout', usercontrollers.logoutuser);
router.get('/pendingleave', usercontrollers.getleave);
router.post('/pendingleave', usercontrollers.postleave);


module.exports = router;