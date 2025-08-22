const mongoose = require('mongoose');

const contadorSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  secuencia: {
    type: Number,
    default: 1
  }
});

const Contador = mongoose.model('Contador', contadorSchema);

const obtenerSiguienteId = async (nombreColeccion) => {
  const resultado = await Contador.findOneAndUpdate(
    { nombre: nombreColeccion },
    { $inc: { secuencia: 1 } },
    { new: true, upsert: true }
  );
  return resultado.secuencia;
};

module.exports = obtenerSiguienteId;
