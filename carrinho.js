const carrinho = [];

function adicionarProduto(produto) {
   const item = carrinho.find(p=> p.nome === produto);
  
  if (item) {
    item.quantidade += 1;
    } else {
      carrinho.push({nome: produto, quantidade: 1});
    }
};

function mostrarCarrinho() {
    console.log(carrinho);
    carrinho.forEach(item => {
        console.log(`${item.nome}: ${item.quantidade}`);
    });
};

function removerProduto(produto) {
    
    const index = carrinho.findIndex(item => item.nome === produto);

        if (index !== -1) {
            const item = carrinho[index];
            item.quantidade -= 1;

            if(item.quantidade === 0){
            carrinho.splice(index, 1);
            console.log(`Produto "${produto}" removido do carrinho.`);
            } else {
              console.log(`Quantidade de "${produto}" diminuída para ${item.quantidade}.`);
            }
        } else {
            console.log(`Produto "${produto}" não encontrado no carrinho.`);
        }
}

function mostrarQuantidade() {
    const quantidade = carrinho.length;
    console.log(`O carrinho contém ${quantidade} produto(s).`);
}

adicionarProduto("Maçã");
adicionarProduto("Banana");
adicionarProduto("Laranja");
adicionarProduto("Maçã");
mostrarCarrinho();

mostrarQuantidade();

removerProduto("Maçã");
mostrarCarrinho();