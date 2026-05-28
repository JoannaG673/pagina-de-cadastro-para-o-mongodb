const express = require('express'); // Criar rotas 
const cors = require('cors'); // Consiga acessar o backend de fora
const mongoose = require('mongoose'); // Biblioteca do Banco de Dados
const Usuario = require('./models/Usuario'); // Importa o modelo que criamos acima
require('dotenv').config(); // Lê o arquivo .env 
const app = express(); // Cria a aplicação backend

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000; // Pega a PORT do .env ou usa 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/meubanco'; // URL do banco
mongoose.connect(MONGO_URI)
    .then(() => console.log('BD CONECTADO com sucesso!'))
    .catch(err => console.error('Erro ao conectar ao BD:', err));
app.get('/api/dados', (req, res) => {
    res.json({ mensagem: "Olá do backend" });
});
app.get('/api/usuarios', async (req, res) => {
    try {
        const usuarios = await Usuario.find(); // Busca no banco
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar usuários" });
    }
});
app.post('/api/usuarios', async (req, res) => {
    try {
        const { nome, email } = req.body;
        const novoUsuario = new Usuario({ nome, email });
        await novoUsuario.save(); // Salva no banco
        res.status(201).json({ mensagem: "Usuário criado com sucesso!", usuario: novoUsuario });
    } catch (error) {
        res.status(400).json({ erro: "Erro ao salvar usuário" });
    }
});
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});