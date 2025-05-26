const express = require('express');
const router = express.Router();
const mysql = require('mysql2');
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);
const { v4: uuidv4 } = require('uuid');

// GET all dealerships
router.get('/manage', (req, res) => {
    const query = `SELECT * FROM dealers`;

    pool.query(query, (err, result) => {
        if (err) {
            console.error('Error fetching dealerships:', err.sqlMessage || err.message);
            return res.status(500).send('Failed to retrieve dealerships');
        }

        res.status(200).json({ dealerships: result });
    });
});

// POST add a new dealership
router.post('/add', (req, res) => {
    console.log("DEBUG: Incoming dealership payload:", req.body); // 🔍 log incoming payload

    const {
        manufacturerID,
        dealerName,
        streetNo,
        streetName,
        suburb,
        postcode,
        longitude,
        latitude
    } = req.body;

    // Basic validation
    if (!manufacturerID || !dealerName || !longitude || !latitude) {
        console.warn("Validation failed. Required fields missing.");
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const dealerID = uuidv4();

    const insertQuery = `
        INSERT INTO dealers 
        (dealerID, manufacturerID, dealerName, streetNo, streetName, suburb, postcode, longitude, latitude)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    pool.query(insertQuery, [
        dealerID,
        manufacturerID,
        dealerName,
        streetNo || null,
        streetName || null,
        suburb || null,
        postcode || null,
        longitude,
        latitude
    ], (err, result) => {
        if (err) {
            console.error('SQL Insert Error:', err.sqlMessage || err.message);
            return res.status(500).json({ error: err.sqlMessage || err.message });
        }

        res.status(201).json({
            message: 'Dealership added successfully',
            dealership: {
                id: dealerID,
                manufacturerID,
                dealerName,
                streetNo,
                streetName,
                suburb,
                postcode,
                longitude,
                latitude
            }
        });
    });
});

// DELETE a dealership
router.delete('/delete/:id', (req, res) => {
    const dealerID = req.params.id;

    const deleteQuery = `DELETE FROM dealers WHERE dealerID = ?`;

    pool.query(deleteQuery, [dealerID], (err, result) => {
        if (err) {
            console.error('Error deleting dealership:', err.sqlMessage || err.message);
            return res.status(500).send('Server unable to delete dealership');
        }

        res.status(200).json({ message: 'Dealership deleted successfully' });
    });
});

module.exports = router;
