const express = require('express');
const db = require('./service/databaseConnection');
const app = express();
const port = 3000;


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

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})