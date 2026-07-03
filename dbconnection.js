const mysql = require("mysql2");

var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'deepa',
    database: 'shopping2'
});

connection.connect(function (err) {
    if (err) throw err;

    connection.query(
        "insert into Product values ('pizza','food',200),('dabeli','food',80),('noodles','food',300)",
        function (err, result, fields) {
            if (err) throw err;
            console.log(result);
        }
    );
});

connection.connect(function (err) {
    if (err) throw err;

    connection.query(
        "insert into Customer values ('chintu','kudrat'),('golu','upi'),('amit','bihar')",
        function (err, result, fields) {
            if (err) throw err;
            console.log(result);
        }
    );
});