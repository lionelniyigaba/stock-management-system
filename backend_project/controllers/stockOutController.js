const db = require('../config/db');

const createStockOut = (req,res) =>{
    const {spare_park_id,stockOutQuantity,stockOutUnitPrice,stockOutDate} = req.body
    const totalPrice = stockOutQuantity*stockOutUnitPrice

    const sql = `INSERT INTO stock_out SET ?`
    db.query(sql, {spare_park_id,stockOutQuantity,stockOutUnitPrice,stockOutDate,totalPrice} , (err,results) => {
        if(err) throw err;
        res.send(`Stock was added to Stockin table`)
    });
}

    const getStockOut = (req,res) => {
        db.query(`SELECT * FROM stock_out`, (err,results) => {
            if(err) throw err;
            res.json(results)
        })
    }
    const updateStockOut = (req,res) => {
        const {id} = req.params;
        const { stockOutQuantity } = req.body;
        db.query(
            `UPDATE stock_out SET stockOutQuantity = ? WHERE id = ?`,
            [stockOutQuantity, id],
            (err) => {
                if(err) throw err;
                res.send('')
            }
        )
    }

    const deleteStockOut = (req,res) => {
        const {id} = req.params;
        const sql = `DELETE FROM stock_out WHERE id = ?`

        db.query(sql, [id], (err) => {
            if(err) throw err;
            res.send(`Delete was a success`)
        })
    }

module.exports = {
    createStockOut,
    getStockOut,
    updateStockOut,
    deleteStockOut,
};















