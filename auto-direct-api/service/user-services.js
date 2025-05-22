const mysql = require('mysql2');
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);

const createUser = async (userNewID, user ) => {
	try {
		const {firstName, lastName, emailAddress, passwordHash, phoneNumber, streetNo, streetName, suburb, postcode} = user;

		// Prep SQL query with added timestamp fro createdAt
		let createdTime = new Date(Date.now()).toISOString().replace('T', ' ').slice(0, 19);
		const query = `INSERT INTO users (userID, firstName, lastName, emailAddress, passwordHash, phone, createdTime, streetNo, streetName, suburb, postcode)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

		return new Promise((resolve, reject) => {
			pool.query(query, [
				userNewID, firstName, lastName, emailAddress, passwordHash, phoneNumber, createdTime, streetNo, streetName, suburb, postcode],
				(err, result) => {
				if (err) reject(err);
					resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'error while creating user: ' + err;
	}
}

const getAllUsers = () => {
	try {
		const query = `SELECT userID, firstName, lastName, emailAddress, phone, createdTime FROM users`;

		return new Promise((resolve, reject) => {
			pool.query(query, (err, result) => {
				if (err) reject(err);
				resolve(result);
			})
		})
	} catch (err) {
		throw 'error while querying user'
	}
}

const getUserByEmail = (emailAddress) => {
	try {
		const query = `SELECT * FROM users WHERE (users.emailAddress = ?)`;
		return new Promise((resolve, reject) => {
			pool.query(query, [emailAddress],
				(err, result) => {
				if (err) reject(err);
					resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'error while querying users: ' + err;
	}
};

const getEmailPasswordRole = async (emailAddress, password) => {
	try {
		const query = `SELECT userID, emailAddress, passwordHash FROM users WHERE (users.emailAddress = ?)`;
		return new Promise((resolve, reject) => { 
		pool.query(query, [emailAddress, password],
			(err, result) => {
				if (err) reject(err);
				resolve(result);
			}
		);
	})
	} catch (err) {
		throw 'error while querying users: ' + err;
	}
}

const getUser = async (userID) => {
	try {
		const query = `SELECT firstName, lastName, emailAddress, phone, createdTime, streetNo, streetName, suburb, postcode FROM users WHERE (users.userID = ?)`;
		return new Promise((resolve, reject) => {
			pool.query(query, [userID],
			(err, result) => {
				if (err) reject(err);
				resolve(result);
			}
		);
	})
	} catch (err) {
		throw 'error while querying users: ' + err;
	}
}

const getUserAuth = async (userID) => {
	try {
		const query = `SELECT label FROM users 
			LEFT OUTER JOIN user_roles ON users.userID = user_roles.userID
			JOIN roles ON user_roles.roleID = roles.roleID
			WHERE (users.userID = ?)`;
		return new Promise((resolve, reject) => {
			pool.query(query, [userID],
			(err, result) => {
				if (err) reject(err);
				resolve(result);
			}
		);
	})
	} catch (err) {
		throw 'error while querying users: ' + err;
	}
}

const updateUserRole = async (newUserRoleID, userID, roleID) => {
	const query = 'INSERT INTO '
}

module.exports = { getAllUsers, createUser, getUserByEmail, getEmailPasswordRole, getUser, getUserAuth, updateUserRole };