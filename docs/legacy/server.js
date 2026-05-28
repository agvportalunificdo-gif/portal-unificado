const express = require('express');
const app = express();

const authRoutes = require('./auth');

app.use(express.json());
app.use('/api', authRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});