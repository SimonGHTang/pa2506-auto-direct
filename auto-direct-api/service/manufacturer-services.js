const mysql = require('mysql2');
const { connectionConfig } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);

const createManufacturer = async ( manufacturerID, name, ABN, country ) => {
	try {
		const query = `INSERT INTO user_roles (manufacturerID, manufacturerName, ABN, country, active)	VALUES (?, ?, ?)`;
		return new Promise((resolve, reject) => {
			pool.query(query, [ manufacturerID, name, ABN, country, true ], 
				(err, result) => {
				if (err) reject(err);
					resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'createManufacturer error: ' + err
	}
}

const getManufacturers = async () => {
	try {
		const query = `SELECT * FROM manufacturers`;
		return new Promise((resolve, reject) => {
			pool.query(query, 
				(err, result) => {
				if (err) reject(err);
					resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'getManufacturers error: ' + err
	}
}

const getManufacturerByID = async (manufacturerID) => {
	try {
		const query = `SELECT * FROM manufacturers WHERE manufacturerID = ? AND active = 1`;
		return new Promise((resolve, reject) => {
			pool.query(query, [ manufacturerID ], 
				(err, result) => {
				if (err) reject(err);
					resolve(result[0]);
				}
			);
		})
	} catch (err) {
		throw 'getManufacturerByID error: ' + err
	}
}

const updateManufacturer = async (manufacturerID, manufacturerName, ABN, country, active) => {
	try {
		const query = `UPDATE manufacturers SET manufacturerName = ?, ABN = ?, country = ?, active = ? WHERE manufacturerID = ?`;
		return new Promise((resolve, reject) => {
			pool.query(query, [manufacturerName, ABN, active, country, manufacturerID ],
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

const disableManufacturer = async (manufacturerID) => {
	try {
		const query = `UPDATE manufacturers SET active = ? WHERE manufacturerID = ?`;
		return new Promise((resolve, reject) => {
			pool.query(query, [0, manufacturerID ],
			(err, result) => {
				if (err) reject(err);
				resolve(result);
				}
			);
		})
	} catch (err) {
		throw 'getUserRoles error: ' + err;
	}
}

module.exports = { createManufacturer, getManufacturers, getManufacturerByID, updateManufacturer, disableManufacturer };