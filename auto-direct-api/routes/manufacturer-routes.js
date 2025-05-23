const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const verifyToken = require('../middleware/authentication');
const authorizeUser = require('../middleware/authorization');
const { getRoleIDByLabel, getUserRolesByID, createUserRole } = require('../service/role-services.js');
const { getUserByEmail, createUser, getEmailPasswordRole, getUser } = require('../service/user-services.js');

//
// router.get()

// //
// router.post();

module.exports = router;