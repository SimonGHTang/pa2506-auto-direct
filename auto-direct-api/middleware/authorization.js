const jwt = require('jsonwebtoken');
const mysql = require('mysql2');
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);

function authorizeUser(req, res, next) {

	try {
		const query = `SELECT role, userID 
FROM users LEFT OUTER JOIN user_roles ON users.userID = user_roles.user
WHERE (users.userID = ?)`;
		pool.query(query, [req.userID],
			(err, rows) => {
				if (!rows) {
					return res.status(401).json({ error: 'Authorization error: no user roles' });
				}
				let roles = rows.map((row) => row.role);
				req.roles = roles;
			}
		);

		next();
	} catch (error) {
		res.status(500).json({ error: 'Authorization failed' });
	}
};

module.exports = authorizeUser;