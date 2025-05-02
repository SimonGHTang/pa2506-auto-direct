const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const db = require('../service/databaseConnection');

// User registration
router.post('/register', async (req, res) => {
try {
	connection = db();

	hashedPassword = await bcrypt.hash(body.password, 10);

	let query = `"INSERT INTO users (firstName, lastName, emailAddress, passwordHash, phone, createdTime, address, suburb, postcode)
VALUES (${body.firstName}, ${body.lastName}, ${body.emailAddress},${hashedPassword}, ${body.phone}, ${Date.now()}, ${body.address}, ${body.suburb}, ${body.postcode});`

	connection.query(query)
	res.status(201).json({ message: 'User registered successfully' });
} catch (error) {
	res.status(500).json({ error: 'Registration failed' });
}
});

// User login
router.post('/login', async (req, res) => {
	try {
		const { username, password } = req.body;

		if (!user) {
			return res.status(401).json({ error: 'Authentication failed' });
		}
		const passwordMatch = await bcrypt.compare(password, user.password);
		if (!passwordMatch) {
			return res.status(401).json({ error: 'Authentication failed' });
		}
		const token = jwt.sign({ userId: user._id }, 'your-secret-key', {
			expiresIn: '1h',
		});
		res.status(200).json({ token });
	} catch (error) {
		res.status(500).json({ error: 'Login failed' });
	}
});

module.exports = router;