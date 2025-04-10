const express = require('express');
const db = require('./service/databaseConnection');
const app = express();
const port = 3000;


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

app.listen(port, () => {
  console.log(`App listening on port ${port}`)
})