const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const verifyToken = require('../middleware/authentication');
const authorizeUser = require('../middleware/authorization');
const { createManufacturer, getManufacturers, updateManufacturer, disableManufacturer } = require('../service/manufacturer-services.js');

router.post("/create", [ verifyToken, authorizeUser ], async (req, res) => {
	try {
		if(!req.roles.includes('Administrator')) throw 'User does not have permission for Admin actions!'

		const { name, ABN, country, active } = req.body;
		const manufacturerNewID = uuidv4();
		const result = await createManufacturer(manufacturerNewID, name, ABN, country, active);
		res.status(200).json({ result: result })
	} catch (error) {
		throw 'create manufacturer error: ' + error;
	}
})

router.get("/manufacturers", [ verifyToken, authorizeUser ], async (req, res) => {
	try {
		if(!req.roles.includes('Administrator')) throw 'User does not have permission for Admin actions!'
		const result = await getManufacturers();

		res.status(200).json({ result: result })
	} catch (error) {
		throw 'get manufacturers error: ' + error;
	}
})

router.put("/update", [ verifyToken, authorizeUser ], async (req, res) => {
	try {
		if(!req.roles.includes('Administrator')) throw 'User does not have permission for Admin actions!'

		const { manufacturerID, name, ABN, country, active } = req.body.manufacturer;
		const result = await updateManufacturer(manufacturerID, name, ABN, country, active);
		res.status(200).json({ result: result })
	} catch (error) {
		throw 'update manufacturer error: ' + error;
	}
})

router.put("/disable", [ verifyToken, authorizeUser ], async (req, res) => {
	try {
		if(!req.roles.includes('Administrator')) throw 'User does not have permission for Admin actions!'

		const { manufacturerID } = req.body;
		const result = await disableManufacturer(manufacturerID);
		res.status(200).json({ result: result })
	} catch (error) {
		throw 'disable manufacturer error: ' + error;
	}
})

module.exports = router;