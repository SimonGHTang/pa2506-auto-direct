const express = require('express');
const db = require('./service/databaseConnection');
const verifyToken = require('../middleware/authentication');
const userRoutes = require('../routes/user-routes')
const app = express();
const port = 3000;

const cors = require("cors");
app.use(cors());
app.use(express.json()); // Needed to parse JSON bodies


// Is the below block just a test or is it the home page?

app.get('/', (req, res, next) => {
  connection = db();

  connection.query("SELECT * FROM number", function (err, result, fields) {
    if (err) {
      // If an error occurred, send a generic server failure
      console.log(`not successful! ${err}`)
      connection.destroy();
    } else {
      //If successful, inform as such
      console.log(`Query was successful, ${result}`)

      //send json file to end user if using an API
      res.json(result)

      //destroy the connection thread
      connection.destroy();
    }
  });
})

/*
 * Initial Register User Function
 * This function serves as an initial test for creating user accounts, and essentially
 * testing the write functionality to the database
*/

app.post('/api/register-user', (req, res) => {
  connection = db();

  // ties the JSON object that we get in req.body

  const {firstName, lastName, emailAddress, password, phoneNumber, streetNo, streetName, suburb, postcode} = req.body;

  // Prep SQL query with added timestamp fro createdAt

  let createdTime = new Date(Date.now()).toISOString().replace('T', ' ').slice(0, 19);

  const query = `INSERT INTO users (firstName, lastName, emailAddress, passwordHash, phone, createdTime, streetNo, streetName, suburb, postcode)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  // Execute the query

  connection.query(query, [firstName, lastName, emailAddress, password, phoneNumber, createdTime, streetNo, streetName, suburb, postcode],
    (err, result) => {
      if (err) {
        console.error('Unable to insert user: ', err);
        res.status(500).send('Server error');
      }
      else {
        res.status(200).send('User has been added');
        console.log('User has successfully been added');
      }
      connection.destroy();
    }
  );
});

/*
 * Below code block is a test for the database connection. It will be used to
 * simply retrieve all users from the database.
 * THIS MUST BE REMOVED BEFORE HANDOVER
*/

  app.get('/api/db-connection-test', (req, res) => {

    connection = db();

    connection.query('SELECT * from users', (err, results) => {
      if (err) {
        console.error('Query failed: ${err}');
        res.status(500).send('Server error');
      }
      else {
        res.json(results);
      }

      connection.destroy();
    });
  });

// End of database connection test
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/user', userRoutes);

app.listen(port, () => {
  console.log(`App listening on port ${PORT}`)
})