// '/user' api route
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const { connectionConfig, jwtKey } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);
const verifyToken = require('../middleware/authentication')

/*
 * Initial Register User Function
 * This function serves as an initial test for creating user accounts, and essentially
 * testing the write functionality to the database
*/
router.post('/register', (req, res) => {
	// ties the JSON object that we get in req.body
	const {firstName, lastName, emailAddress, password, phoneNumber, streetNo, streetName, suburb, postcode} = req.body;
	const salt = bcrypt.genSaltSync(12);
	const salt = bcrypt.genSaltSync(12);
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
		const { emailAddress, password } = req.body;
		const query = `SELECT userID, emailAddress, passwordHash FROM users WHERE (users.emailAddress = ?)`;
		pool.query(query, [emailAddress, password],
			(err, rows) => {
				if (!rows) {
					return res.status(401).json({ error: 'Authentication failed: no user match' });
				}
				let user = rows[0];
				const passwordMatch = bcrypt.compareSync(password, user.passwordHash);
				if (!passwordMatch) {
					return res.status(401).json({ error: 'Authentication failed: incorrect password' });
				}
				const token = jwt.sign({ userId: user.userID }, jwtKey, {	expiresIn: '7d' });

				res.status(200).send({ token: token });
			}
		);
	} catch (error) {
		res.status(500).json({ error: 'Login failed' });
	}
});

router.get('/profile', verifyToken, (req, res) => {
	console.log(JSON.stringify(req.userId));
	res.status(200).send("profile response");
	// try {
	// 	console.log(req);
	// 	const { emailAddress, password } = req.body;
	// 	const query = `SELECT userID, emailAddress, passwordHash FROM users WHERE (users.emailAddress = ?)`;
	// 	pool.query(query, [emailAddress, password],
	// 		(err, rows) => {
	// 			if (!rows) {
	// 				return res.status(401).json({ error: 'Authentication failed: no user match' });
	// 			}
	// 			let user = rows[0];
	// 			const passwordMatch = bcrypt.compareSync(password, user.passwordHash);
	// 			if (!passwordMatch) {
	// 				return res.status(401).json({ error: 'Authentication failed: incorrect password' });
	// 			}
	// 			const token = jwt.sign({ userId: user.userID }, jwtKey, {
	// 				expiresIn: '7d',
	// 			});
	// 			res.status(200).json({ token });
	// 		}
	// 	);
	// } catch (error) {
	// 	res.status(500).json({ error: 'Login failed' });
	// }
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

module.exports = router;