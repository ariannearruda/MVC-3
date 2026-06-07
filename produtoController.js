const Produto = require('../models/produto');

// Página inicial
exports.getIndex = (req, res) => {
    res.render('index');
};

// Página Sobre
exports.getSobre = (req, res) => {
    res.render('sobre');
};

// Página Contato
exports.getContato = (req, res) => {
    res.render('contato');
};

// Página Produtos
exports.getProdutos = async (req, res) => {
    try {
        const produtos = await Produto.find();
        res.render('produtos', { produtos });
    } catch (error) {
        console.log(error);
        res.status(500).send('Erro ao carregar produtos');
    }
};

// Adicionar produto
exports.postAddProduto = async (req, res) => {
    try {
        const { nome } = req.body;

        if (nome) {
            await Produto.create({ nome });
        }

        res.redirect('/produtos');
    } catch (error) {
        console.log(error);
        res.status(500).send('Erro ao adicionar produto');
    }
};

// Deletar produto
exports.postDeleteProduto = async (req, res) => {
    try {
        const id = req.params.id;

        await Produto.findByIdAndDelete(id);

        res.redirect('/produtos');
    } catch (error) {
        console.log(error);
        res.status(500).send('Erro ao deletar produto');
    }
};

// Mostrar formulário de edição
exports.getEditProduto = async (req, res) => {
    try {
        const id = req.params.id;

        const produto = await Produto.findById(id);

        if (!produto) {
            return res.redirect('/produtos');
        }

        res.render('edit', { produto });
    } catch (error) {
        console.log(error);
        res.status(500).send('Erro ao carregar edição');
    }
};

// Atualizar produto
exports.postUpdateProduto = async (req, res) => {
    try {
        const id = req.params.id;

        await Produto.findByIdAndUpdate(id, {
            nome: req.body.nome
        });

        res.redirect('/produtos');
    } catch (error) {
        console.log(error);
        res.status(500).send('Erro ao atualizar produto');
    }
};