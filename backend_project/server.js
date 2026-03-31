const express = require('express');
const cors = require('cors');`  `

const app = express();

app.use(cors());
app.use(express.json())

app.use('/api/spareparts', require('./routes/sparePartRoutes'));

app.use('/api/stockout', require('./routes/stockOutRoutes'));

app.listen(5000, () => {
    console.log('Server started at 5000');
});