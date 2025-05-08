// '/vehicle' api route
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const { connectionConfig, jwtKey } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '..', 'vehicle-images'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix)
    }
})

const upload = multer({ storage: storage})

/*
 * Add a Vehicle Function
 * This function adds a Vehicle to Auto's Direct
 * It will then require approval from an Auto's Direct Employee
 * 
 * NOTE: For now, it won't require a user to be authenticated - this will need
 * to be implemented. Just getting the functionality in for now.
*/

router.post('/add-vehicle', upload.array('images', 10), (req, res) => {
    console.log(req.body);
    console.log(req.files);

    // Prepare the passed JSON object into req.body for handling
    // Note: Make (which is the manufacturer) is hard coded for now
    const {make, modelName, bodyType, fuelType, driveType, cylinders, doors, transmission, colour, price, description} = req.body;
    let approvalStatus = 'Pending Approval';
    
    const vehicleQuery = `INSERT INTO vehicles (make, modelName, bodyType, fuel, driveType, cylinders, doors, transmission, colour, price, description, approvalStatus)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    // Execute the query
    pool.query(vehicleQuery, [make, modelName, bodyType, fuelType, driveType, cylinders, doors, transmission, colour, price, description, approvalStatus],
        (err, result) => {
            console.log(JSON.stringify(result));
            if (err) {
                console.error('Unable to insert vehicle: ', err);
                res.status(500).send('Server error');
            }
            else {
                res.status(201).send('Vehicle has been added');
                console.log('Vehicle has successfully been added');
            }
        }
    );

});

/*
 * Approve Vehicle Function
 * This function approves a pending vehicle
 * It will be used by user accounts with the Employee or Administrator role
 *
*/

/*
 * Edit Vehicle Function
 * This function is for editing a vehicle
 * It will be used by user accounts with the Manufacturer, Employee, or Administrator role
 *
*/

/*
 * Remove Vehicle Function
 * This function is for removing a vehicle
 * It will be used by user accounts with the Manufacturer, Employee, or Administrator role
 *
*/


module.exports = router;