const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));
const produto = data.produtos.find(p => p.id === id);
const container = document.getElementById("detalhes-container");

if (produto) {
  container.innerHTML = `
    <div class="row bg-white p-4 rounded shadow">
      <div class="col-md-5"><img src="${produto.imagem}" class="img-fluid rounded"></div>
      <div class="col-md-7">
        <h2>${produto.nome}</h2>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p><strong>Preço:</strong> R$ ${produto.preco.toFixed(2)}</p>
        <p><strong>Status:</strong> ${produto.emEstoque ? "Em estoque" : "Esgotado"}</p>
        <p><strong>Descrição:</strong> ${produto.descricao}</p>
        <a href="index.html" class="btn btn-secondary mt-3">Voltar</a>
      </div>
    </div>
  `;
}