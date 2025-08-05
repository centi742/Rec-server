const mysql      = require('mysql2');
const connection = mysql.createConnection({
  host     : 'localhost',
  user     : 'root',
  password : '',
  database : 'rec'
});

const promiseconection = connection.promise();

module.exports = promiseconection;