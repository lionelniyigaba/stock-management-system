const mysql2 = require('mysql2');

const db = mysql2.createConnection(
    
    {
        host:'localhost',
        user:'root',
        password:'',
        database:'sims'+

    }
);

db.connect((err) =>{
    if(err) throw err;
    console.log('Database Connected');
});


module.exports =db;