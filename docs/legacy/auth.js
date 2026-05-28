const express = require('express');
const router = express.Router();

const pool = require('./db');
const bcrypt = require('bcrypt');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Buscar usuário
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Usuário não encontrado' });
    }

    const user = result.rows[0];

    // 2. Comparar senha
    const senhaCorreta = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!senhaCorreta) {
      return res.status(401).json({ error: 'Senha incorreta' });
    }

    // 3. Criar sessão
    await pool.query(
      'INSERT INTO sessions (user_id, expires_at) VALUES ($1, NOW() + INTERVAL \'1 hour\')',
      [user.id]
    );

    // 4. Resposta
    res.json({
      message: 'Login realizado',
      user: {
        id: user.id,
        nome: user.nome,
        tipo: user.tipo
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

module.exports = router;