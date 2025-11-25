const { Pool } = require('pg')

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '1994',
    port: 5432,
});

pool.connect()
    .then(() => console.log('Conexão com o banco bem sucedida! ✅'))
    .catch(err => console.error('Falha na conexão com o banco de dados! ❌'))


    
const cors = require('cors');
const express = require('express');
const app = express();

app.use(cors());
app.use(express.json());



app.post('/insert', async (req, res) => {
    const client = await pool.connect();
    const sql = "INSERT INTO usuarios (nome, email) VALUES ($1, $2)";

    await client.query(sql, [req.body.nome, req.body.email])

    res.json(sql.rows)
});

app.get('/insert', async (req, res) => {
    const client = await pool.connect();
    const sql = await client.query('SELECT * FROM usuarios')

    res.json(sql.rows)
});

app.patch('/insert/:id', async (req, res) => {

    const client = await pool.connect();
    const sql = await client.query('UPDATE usuarios SET nome=$1 email=$2 WHERE id=$3', [req.params.nome, req.params.email, req.params.id])

    res.json(sql.rows)
});

app.delete('/insert/:id', async (req, res) => {

    const client = await pool.connect();
    const sql = await client.query('DELETE * FROM usuarios WHERE id=$1', [req.params.id])

    res.sendStatus(204);
});

app.listen(3000, () => console.log('🚀 Servidor rodando na porta 3000'));