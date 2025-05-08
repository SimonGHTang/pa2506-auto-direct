const jwt = require('jsonwebtoken');
const { jwtKey } = require('../config/connectionsConfig');
function verifyToken(req, res, next) {
const token = req.header('Authorization');
	if (!token) return res.status(401).json({ error: 'Access denied' });
	try {
		const decoded = jwt.verify(token, jwtKey);
		req.userID = decoded.userId;
		next();
	} catch (error) {
		res.status(401).json({ error: 'Invalid token' });
	}
 };

module.exports = verifyToken;