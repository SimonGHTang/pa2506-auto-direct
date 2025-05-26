const mysql = require('mysql2');
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);

const createUser = async (userNewID, user ) => {
	try {
		const {firstName, lastName, emailAddress, passwordHash, phoneNumber, streetNo, streetName, suburb, postcode, user_status} = user;

		// Prep SQL query with added timestamp fro createdAt
		let createdTime = new Date(Date.now()).toISOString().replace('T', ' ').slice(0, 19);
		const query = `INSERT INTO users (userID, firstName, lastName, emailAddress, passwordHash, phone, createdTime, streetNo, streetName, suburb, postcode, user_status)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

		return new Promise((resolve, reject) => {
			pool.query(query, [
				userNewID, firstName, lastName, emailAddress, passwordHash, phoneNumber, createdTime, streetNo, streetName, suburb, postcode, user_status],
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
		const query = `SELECT userID, firstName, lastName, emailAddress, phone, createdTime, user_status FROM users`;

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

const getUserByID = async (userID) => {
	try {
		const query = `SELECT firstName, lastName, emailAddress, phone, createdTime, streetNo, streetName, suburb, postcode, user_status FROM users WHERE (users.userID = ?)`;
		return new Promise((resolve, reject) => {
			pool.query(query, [userID],
				(err, result) => {
					if (err) reject(err);
					resolve(result[0]);
				}
			);
		})
	} catch (err) {
		throw 'error while querying users: ' + err;
	}
}

const updateUser = async (userID, firstName, lastName, emailAddress, phoneNumber, user_status) => {
	try {
		const query = `UPDATE users SET firstName = ?, lastName = ?, emailAddress = ?, phone = ?, user_status = ? WHERE userID = ?`;
		return new Promise((resolve, reject) => {
			pool.query(query, [firstName, lastName, emailAddress, phoneNumber, user_status, userID],
				(err, result) => {
					if (err) reject(err);
					resolve(result);
				}
		);
	})
	} catch (err) {
		throw 'error while updating user: ' + err;
	}
}

const disableUserByUserID = async (userID) => {
	try {
		const query = `UPDATE users SET user_status = ? WHERE userID = ?`
		return new Promise((resolve, reject) => {
			pool.query(query, ["Inactive", userID],
				(err, result) => {
					if (err) reject(err);
					resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'error while deleting users: ' + err;
	}
}

module.exports = { getAllUsers, createUser, getUserByEmail, getEmailPasswordRole, getUserByID, updateUser, disableUserByUserID };