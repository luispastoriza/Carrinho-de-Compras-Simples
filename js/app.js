let total = 0;
document.getElementById('lista-produtos').innerHTML = '';
document.getElementById('valor-total').textContent = 'R$ 0'

function adicionar() {
    let produtoSelect = document.getElementById('produto');
    let quantidadeInput = document.getElementById('quantidade');

    let produtoTexto = produtoSelect.value; 
    let quantidade = parseInt(quantidadeInput.value);

    if (!quantidade || quantidade <= 0) {
        alert('Informe uma quantidade válida');
        return;
    }

    // separa nome e preço
    let partes = produtoTexto.split(' - R$');
    let nomeProduto = partes[0];
    let preco = parseInt(partes[1]);

    let subtotal = preco * quantidade;

    // adiciona produto no carrinho
    let carrinho = document.getElementById('lista-produtos');

    carrinho.innerHTML += `
        <section class="carrinho__produtos__produto">
            <span class="texto-azul">${quantidade}x</span> 
            ${nomeProduto} 
            <span class="texto-azul">R$${subtotal}</span>
        </section>
    `;

    // atualiza total
    total += subtotal;
    document.getElementById('valor-total').textContent = `R$${total}`;

    // limpa campo quantidade
    quantidadeInput.value = '';
}

function limpar() {
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$0';
    document.getElementById('quantidade').value = '';
    total = 0;
}
