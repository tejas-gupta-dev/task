const express = require('express');
const admincontrollers = require('../controllers/admin.controllers');

const router = express.Router();


router.post('/admin/register', admincontrollers.registeruser);
router.post('/admin/login', admincontrollers.loginuser);
router.get('/admin/logout', admincontrollers.logoutuser);
router.get('/admin/leaves', admincontrollers.getallleaves);
router.post('/admin/leaves/:leaveId', admincontrollers.updatestatus);


module.exports = router;