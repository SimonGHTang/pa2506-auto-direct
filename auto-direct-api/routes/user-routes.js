// '/user' api route
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const { connectionConfig, jwtKey } = require('../config/connectionsConfig');
const pool = mysql.createPool(connectionConfig);

/*
 * Initial Register User Function
 * This function serves as an initial test for creating user accounts, and essentially
 * testing the write functionality to the database
*/
router.post('/register', (req, res) => {
	console.log(req.body);
	// ties the JSON object that we get in req.body
	const {firstName, lastName, emailAddress, password, phoneNumber, streetNo, streetName, suburb, postcode} = req.body;
	const salt = bcrypt.genSaltSync(18);
	const passwordHash = bcrypt.hashSync(password, salt);
	
	// Prep SQL query with added timestamp fro createdAt
	let createdTime = new Date(Date.now()).toISOString().replace('T', ' ').slice(0, 19);
	const query = `INSERT INTO users (firstName, lastName, emailAddress, passwordHash, phone, createdTime, streetNo, streetName, suburb, postcode)
	VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`;
	
	// Execute the query
	pool.query(query, [firstName, lastName, emailAddress, passwordHash, phoneNumber, createdTime, streetNo, streetName, suburb, postcode],
		(err, result) => {
			console.log(JSON.stringify(result));
			if (err) {
				console.error('Unable to insert user: ', err);
				res.status(500).send('Server error');
			}
			else {
				res.status(201).send('User has been added');
				console.log('User has successfully been added');
			}
		}
	);
});

// User login
router.post('/login', async (req, res) => {
	try {
		console.log(req.body);
		const { emailAddress, password } = req.body;
		const query = `SELECT * FROM users WHERE (users.emailAddress = ?)`;

		pool.query(query, [emailAddress, password],
			(err, rows) => {
				console.log(rows);
				if (!rows) {
					return res.status(401).json({ error: 'Authentication failed: no user match' });
				}

				let user = rows[0];
				const passwordMatch = bcrypt.compareSync(password, user.passwordHash);
				if (!passwordMatch) {
					return res.status(401).json({ error: 'Authentication failed: incorrect password' });
				}
				const token = jwt.sign({ userId: user._id }, jwtKey, {
					expiresIn: '1h',
				});
				res.status(200).json({ token });
			}
		);
		
		// if (!user) {
		// 	return res.status(401).json({ error: 'Authentication failed' });
		// }
		// const passwordMatch = await bcrypt.compareSync(password, user.password);
		// if (!passwordMatch) {
		// 	return res.status(401).json({ error: 'Authentication failed' });
		// }
		// const token = jwt.sign({ userId: user._id }, 'your-secret-key', {
		// 	expiresIn: '1h',
		// });
		// res.status(200).json({ token });
	} catch (error) {
		res.status(500).json({ error: 'Login failed' });
	}
});

/*
 * Assign Customer Role Function
 * This function assigns the Customer role to a user
*/

/*
 * Assign Employee Role Function
 * This function assigns the Employee role to a user
*/

/*
 * Assign Manufacturer Role Function
 * This function assigns the Manufacturer role to a user
 * Users with the Manufacturer role can add/edit/remove vehicles that fall under
 * the ID of their manufacturer
*/

/*
 * Assign Administrator Role Function
 * This function assigns the Administrator role to a user
*/

/*
 * Remove Role Function
 * This function removes a role from a user
 * Can probably make it dynamic so the function can handle the removal of all
 * role types. (We could maybe implement this for role assignment too)
*/

/*
 * Add a Vehicle Function
 * This function adds a Vehicle to Auto's Direct
 * It will then require approval from an Auto's Direct Employee
*/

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