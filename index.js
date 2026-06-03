class Produto {
    constructor (nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }
    exibirInfo() {
        return `${this.nome} custa R$ ${this.preco}`;
    }
}

const Toscana = new Produto('Toscana', 30);
const Calabresa = new Produto('Calabresa', 25);
console.log(Toscana.exibirInfo());
console.log(Calabresa.exibirInfo());

class Carrinho {
    constructor() {
        this.itens = [];
    }

    adicionarProduto(Produto) {
        this.itens.push(Produto);
    }

    calcularTotal() {
        return this.itens.reduce((total, p) => total + p.preco, 0);
    }
}
const celular = new Produto("Iphone", 5000);
const meuCarrinho = new Carrinho();
meuCarrinho.adicionarProduto(celular);
console.log(celular.exibirInfo());
console.log(meuCarrinho.itens[0].exibirInfo());
