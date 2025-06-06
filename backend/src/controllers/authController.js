const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const SECRET = process.env.JWT_SECRET || 'secreto-super-seguro';

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Verifica si el usuario ya existe
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ message: 'El correo ya está en uso' });
    }

    // Hashea la contraseña
    const password_hash = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password_hash });
    return res.status(201).json({ message: 'Usuario creado', user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    return res.status(500).json({ message: 'Error al registrar', error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '2h' });

    return res.json({ message: 'Login exitoso', token });
  } catch (err) {
    return res.status(500).json({ message: 'Error en el login', error: err.message });
  }
};

module.exports = { register, login };
