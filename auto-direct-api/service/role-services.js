const mysql = require('mysql2');
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);

const createUserRole = async ( userRolesNewID, userNewID, customerRoleID ) => {
	try {
		const query = `INSERT INTO user_roles (userRoleID, userID, roleID)	VALUES (?, ?, ?)`;
		return new Promise((resolve, reject) => {
			pool.query(query, [ userRolesNewID, userNewID, customerRoleID ], 
				(err, result) => {
				if (err) reject(err);
					resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'error while querying users roles: ' + err
	}
}

const getRoleIDByLabel = async (roleLabel) => {
	try {
		const query = `SELECT roleID FROM roles WHERE roles.label = ?`
		return new Promise((resolve, reject) => {
			pool.query(query, [roleLabel], 
			(err, result) => {
				if (err) reject(err);
				resolve(result[0].roleID);
				}
			);
		})
	} catch (err) {
		throw 'error while querying roles: ' + err;
	}
};

const getUserRolesByID = async (userID) => {
	try {
		const query = `SELECT * FROM user_roles JOIN roles ON user_roles.roleID = roles.roleID WHERE user_roles.userID = ?;`
		return new Promise((resolve, reject) => {
			pool.query(query, [userID],
			(err, result) => {
				if (err) reject(err);
				resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'getUserRoles error: ' + err;
	}
};

const getRoles = async () => {
	try {
		const query = `SELECT * FROM roles;`
		return new Promise((resolve, reject) => {
			pool.query(query,
			(err, result) => {
				if (err) reject(err);
				resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'getRoles error: ' + err;
	}
};

module.exports = { getRoles, getRoleIDByLabel, getUserRolesByID, createUserRole };