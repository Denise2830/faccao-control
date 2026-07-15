import app from './app';
import pool from './database/connection';

const PORT = 3000;

async function startServer() {
  try {
    await pool.query('SELECT NOW()');

    console.log('✅ Conectado ao PostgreSQL com sucesso!');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', error);
  }
}

startServer();