const areaDetalhes = document.getElementById("conteudo-detalhes")
const parametros = new URLSearchParams(window.location.search)
const id = Number(parametros.get("id"))
const livro = data.produtos.find(item => item.id === id)

if (livro) {
  areaDetalhes.innerHTML = `
    <div class="box-detalhes">
      <div class="row g-4">
        <div class="col-md-4 text-center">
          <img src="${livro.imagem}" class="imagem-detalhes"></div>

        <div class="col-md-8">

          <span class="categoria-detalhes">${livro.categoria}</span>
          <h2 class="titulo-detalhes">${livro.nome}</h2>
          <p class="autor-detalhes">${livro.autor}</p>

          <div class="informacoes">
            <div class="item-info">
              <strong>Editora</strong>
              <span>${livro.editora}</span>
            </div>

            <div class="item-info">
              <strong>Ano</strong>
              <span>${livro.ano}</span>
            </div>

            <div class="item-info">
              <strong>Páginas</strong>
              <span>${livro.paginas}</span>
            </div>

            <div class="item-info">
              <strong>Categoria</strong>
              <span>${livro.categoria}</span>
            </div>

            <div class="item-info">
              <strong>Disponível</strong>
              <span>${livro.emEstoque ? "Sim" : "Não"}</span>
            </div>
          </div>

          <div class="descricao-detalhes">
            <h4>Sinopse</h4>
            <p>${livro.descricao}</p>
          </div>

          <div class="rodape-detalhes">
            <span class="preco-detalhes">R$ ${livro.preco.toFixed(2)}</span>
            <a href="index.html" class="botao-voltar-pagina"> Voltar</a>
          </div>
        </div>
      </div>
    </div>

    <section class="fotos-relacionadas">

      <h3 class="titulo-fotos">Fotos Relacionadas</h3>
      <div class="row g-4">
        ${livro.fotos.map(foto => `
          <div class="col-12 col-sm-6 col-md-4">
            <div class="card-foto">
              <img src="${foto.imagem}" alt="${foto.titulo}">
              <p>${foto.titulo}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

  `
}