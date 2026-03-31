const db = require('../config/db');

exports.createSpareParts = (req, res) => {
    const { name, category, quantity, unitPrice } = req.body;
    const totalPrice = quantity * unitPrice;

    const sql = 'INSERT INTO spare_parts SET ?';

    db.query(sql, { name, category, quantity, unitPrice, totalPrice }, (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }
        res.send('Spare part is added successfully');
    });
};