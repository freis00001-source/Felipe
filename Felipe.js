
const express = require("express");

const app = express();

app.use(express.json());

// Array para armazenar os produtos
let produtos = [];

let proximoId = 1;

// GET - Listar todos os produtos
app.get("/produtos", (req, res) => {
    res.json(produtos);
});

// GET - Consultar um produto pelo ID
app.get("/produtos/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    res.json(produto);
});

// POST - Cadastrar um produto
app.post("/produtos", (req, res) => {
    const { nome, preco, quantidade } = req.body;

    if (!nome || preco === undefined || quantidade === undefined) {
        return res.status(400).json({
            mensagem: "Preencha todos os campos"
        });
    }

    const novoProduto = {
        id: proximoId++,
        nome,
        preco,
        quantidade
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// PUT - Atualizar um produto
app.put("/produtos/:id", (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    const { nome, preco, quantidade } = req.body;

    produto.nome = nome;
    produto.preco = preco;
    produto.quantidade = quantidade;

    res.json({
        mensagem: "Produto atualizado com sucesso",
        produto
    });
});

// DELETE - Excluir um produto
app.delete("/produtos/:id", (req, res) => {
    const id = Number(req.params.id);

    const indice = produtos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: "Produto não encontrado"
        });
    }

    produtos.splice(indice, 1);

    res.json({
        mensagem: "Produto excluído com sucesso"
    });
});

// Inicializar o servidor
app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});
