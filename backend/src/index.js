// backend/src/index.js
const express = require('express');
const cors = require('cors');
const { connectToDatabase, sequelize } = require('./database');
const app = express();
const PORT = process.env.PORT || 3000;

const User = require('./models/User');
const Board = require('./models/Board');
const List = require('./models/List');
const Task = require('./models/Task');

const authRoutes = require('./routes/authRoutes');
const boardRoutes = require('./routes/boardRoutes');
const listRoutes = require('./routes/listRoutes');
const userRoutes = require('./routes/userRoutes'); 
const taskRoutes = require('./routes/taskRoutes'); 
const invitationRoutes = require('./routes/invitationRoutes');

app.use(cors());
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/boards', boardRoutes);
app.use('/api/lists', listRoutes);
app.use('/api/user', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api', invitationRoutes);


app.get('/', (req, res) => {
  res.send('Servidor backend funcionando 🚀');
});

app.listen(PORT, async () => {
  await connectToDatabase();

  // Sincroniza el modelo con la DB (crea la tabla si no existe)
  await sequelize.sync({ alter: true });

  console.log(`Servidor backend corriendo en puerto ${PORT}`);
});
