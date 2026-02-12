let total = 0;
limpar();

function adicionar() {
    
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnidade = produto.split('R$')[1];
    let quantidade = parseInt(document.getElementById('quantidade').value);
    
    if (quantidade <= 0) {
        alert('Informe uma quantidade válida.');
        return; 
    }
    
    let preco = quantidade * valorUnidade;
    let listaProdutos = document.getElementById('lista-produtos');
    
    listaProdutos.innerHTML = listaProdutos.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;
    
    total = total + preco;
    let valorTotal = document.getElementById('valor-total');
    valorTotal.textContent = `R$ ${total}`;
    document.getElementById('quantidade').value = 0;
}

function limpar() {
    total = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0';
}