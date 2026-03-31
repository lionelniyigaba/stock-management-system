const db = require('../config/db')

exports.createStockIn = (req,res) => {
    const { sparePartId , stockInQuantity , stockInUnitPrice , stockInDate } = req.body;
    const totalPrice = stockInQuantity * stockInUnitPrice;

    const sql = `INSERT INTO stock_in SET ?`;
    db.query(sql, {sparePartId,stockInQuantity,stockInUnitPrice,stockInDate,totalPrice},  (err,results) => {
        if(err) throw err;
        res.send('Stock was added in successfully')
    })
}