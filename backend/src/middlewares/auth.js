const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET;

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Token no proporcionado' });

  const token = authHeader.split(' ')[1];
  console.log('🔑 Token recibido:', token);
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded; // Ahora tienes acceso a req.user.id
    console.log(req.user)
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Token inválido' });
  }
};

module.exports = authMiddleware;