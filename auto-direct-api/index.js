const express = require('express');
const db = require('./service/databaseConnection');
const verifyToken = require('../middleware/authentication');
const userRoutes = require('../routes/user-routes')
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/user', userRoutes);

app.listen(port, () => {
  console.log(`App listening on port ${PORT}`)
})