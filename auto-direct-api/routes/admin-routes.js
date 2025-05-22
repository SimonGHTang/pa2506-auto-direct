const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);
const multer = require('multer');

/*
* Retrieve all Employees Function
* This function returns all Employees of Auto's Direct. It will primarily be used
* for Advice Request Assignment.
*/

router.get('/advice-requests/employees', (req, res) => {
    const allEmployeesQuery = `SELECT employees.*, users.firstName, users.lastName
    FROM employees JOIN users ON employees.userID = users.userID`;

    pool.query(allEmployeesQuery, (err, result) => {
        if (err) {
            console.error('Error retrieving employees:', err);
            return res.status(500).send('Server unable to retrieve employees');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    })
})

/*
* View All Advice Requests Function
*
*/

router.get('/advice-requests/all', (req, res) => {

    // Once session management is fully implemented, we will probably need to
    // check the that the accessing user has Employee or Administrator role

    const pendingRequestsQuery = `SELECT * FROM advice_requests`;

    pool.query(pendingRequestsQuery, (err, result) => {
        if (err) {
            console.error('Error retrieving advice requests: ', err);
            return res.status(500).send('Server unable to retrieve advice requests');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    });
});

/*
 * View All Unassigned Requests Function
 * This function returns all of the advice requests that have been submitted by
 * customers.
*/

router.get('/advice-requests/pending', (req, res) => {

    // Once session management is fully implemented, we will probably need to
    // check the that the accessing user has Employee or Administrator role

    const pendingRequestsQuery = `SELECT * FROM advice_requests WHERE status = 'Pending',
    employeeID = NULL`;

    pool.query(pendingRequestsQuery, (err, result) => {
        if (err) {
            console.error('Error retrieving advice requests: ', err);
            return res.status(500).send('Server unable to retrieve advice requests');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    });
});
	
/*
 * Assign Advice Request Function
 * This function assigns an advice request to an employee
*/

router.post('/advice-requests/assign/:id', async (req, res) => {
    const {id} = req.params;
    const {employee} = req.body; // need to figure out how to get employeeID

    const pickUpQuery = `UPDATE advice_requests SET employeeID = ? WHERE
     requestID = ?`;
    
    pool.query(pickUpQuery), [employee, id], (err, result) => {
        if (err) {
            console.error('Error picking up advice request: ', err);
            return res.status(500).send('Server unable to allocate advice request');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    }
});

/*
 * View Advice Request Function
 * This returns details of a singular advice request
*/

router.get('/advice-requests/:id', (req, res) => {
    const {id} = req.params;

    const getRequestQuery = `SELECT * FROM advice_requests WHERE requestID = ?`;

    pool.query(getRequestQuery, [id], (err, result) => {
        if (err) {
            console.error('Error retrieving advice request: ', err);
            return res.status(500).send('Server unable to retrieve advice request');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    });
});

/*
* Manage Vehicles - Return all vehicles function
*

router.get('/manage-vehicles', (req, res) => {

    const allVehiclesQuery = `SELECT v.*, vi.path AS mainImage, m.makeName FROM vehicles v
    LEFT JOIN (SELECT vehicle, path FROM vehicle_images WHERE imageOrder = 1
    ) vi ON v.vehicleID = vi.vehicle
     JOIN Makes m ON v.make = m.makeID`;

    pool.query(allVehiclesQuery, (err, result) => {
        if (err) {
            console.error('Error retrieving vehicles: ', err);
            return res.status(500).send('Server unable to retrieve vehicles');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    });
});

*/

module.exports = router;
