const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const { connectionConfig, jwtKey } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

