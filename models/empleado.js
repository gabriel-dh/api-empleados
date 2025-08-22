const mongoose = require('mongoose');

const empleadoSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true
  },
  nombre: {
    type: String,
    required: true
  },
  cargo: String,
  salario: Number
});

module.exports = mongoose.model('Empleado', empleadoSchema);
