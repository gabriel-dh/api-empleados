const Empleado = require('../models/empleado');
const obtenerSiguienteId = require('../utils/contador');

exports.obtenerEmpleados = async (req, res) => {
  const empleados = await Empleado.find();
  res.json(empleados);
};

exports.obtenerEmpleado = async (req, res) => {
  const empleado = await Empleado.findOne({ id: req.params.id });
  if (!empleado) return res.status(404).json({ mensaje: 'Empleado no encontrado' });
  res.json(empleado);
};

exports.crearEmpleado = async (req, res) => {
  const nuevoId = await obtenerSiguienteId('empleado');
  const nuevoEmpleado = new Empleado({
    id: nuevoId,
    nombre: req.body.nombre,
    cargo: req.body.cargo,
    salario: req.body.salario
  });
  await nuevoEmpleado.save();
  res.status(201).json(nuevoEmpleado);
};

exports.actualizarEmpleado = async (req, res) => {
  try {
    const actualizado = await Empleado.findByIdAndUpdate(
      req.params.id,  
      req.body,
      { new: true, runValidators: true } 
    );

    if (!actualizado) {
      return res.status(404).json({ mensaje: 'Empleado no encontrado' });
    }

    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar', error: error.message });
  }
};

exports.eliminarEmpleado = async (req, res) => {
  const eliminado = await Empleado.findByIdAndDelete(req.params.id);
  if (!eliminado) return res.status(404).json({ mensaje: 'Empleado no encontrado' });
  res.json({ mensaje: 'Empleado eliminado' });
};

exports.eliminarEmpleadoConIdNumerico = async (req, res) => {
  try {
    const id = parseInt(req.params.id); // convertir a número porque tu schema usa Number
    const empleado = await Empleado.findOneAndDelete({ id: id });

    if (!empleado) {
      return res.status(404).json({ mensaje: 'Empleado no encontrado' });
    }

    res.json({ mensaje: 'Empleado eliminado correctamente', empleado });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
};
