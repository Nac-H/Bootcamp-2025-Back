const express = require('express');
const cors = require('cors')
const mongoose = require('./db');
const performance= require('./middlewares/performance');
const params = require("./middlewares/Params");
const eventRoutes = require('./controllers/v1/events');
const health  = require('./controllers/v1/health');

const app = express();
app.use(express.json());
app.use(performance);
app.use(params);
app.use(cors({
  origin: 'http://localhost:3000'
}));
/** Controllers */

app.use('/api/v1/events', eventRoutes);
app.use('/api/v1/health', health); 
const port = 3030;
app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`);
});

