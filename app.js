const express = require('express');
const dotenv = require('dotenv');
const cors = require("cors");
const conectarDB = require('./config/db');
const empleadoRoutes = require('./routes/empleadoRoutes');

dotenv.config();

const app = express();
app.use(cors());
conectarDB();
app.use(express.json());

app.use('/api/empleados', empleadoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor en puerto ${PORT}`);
});
