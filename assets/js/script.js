const areaDestaques = document.getElementById("lista-destaques")
const areaLivros = document.getElementById("lista-livros")
const filtroCategoria = document.getElementById("filtro-categoria")
const campoBusca = document.getElementById("campo-busca")

function mostrarDestaques() {
  const livrosDestaque = data.produtos.filter(item => item.destaque)

  areaDestaques.innerHTML = livrosDestaque.map((livro, index) => `

    <div class="carousel-item ${index === 0 ? "active" : ""}">
      <div class="slide">
        <div class="imagem-slide-area">
          <img src="${livro.imagem}" alt="${livro.nome}" class="imagem-slide">
        </div>

        <div class="slide-texto">
          <span class="categoria-slide">${livro.categoria}</span>
          <h3>${livro.nome}</h3>
          <p class="autor-slide">${livro.autor}</p>
        </div>
      </div>
    </div>

  `).join("")
}

function criarCard(livro) {
  return `

    <div class="col-12 col-sm-6 col-lg-3">
      <div class="card-livro">
        <div class="imagem-card">
          <img src="${livro.imagem}" alt="${livro.nome}">
        </div>

        <div class="conteudo-card">
          <span class="categoria-card">${livro.categoria}</span>
          <h3 class="titulo-card">${livro.nome}</h3>
          <p class="autor-card"> ${livro.autor}</p>

          <div class="rodape-card">
            <span class="preco-card">R$ ${livro.preco.toFixed(2)}</span>
            <a href="detalhes.html?id=${livro.id}" class="botao-card">Ver mais</a>
          </div>
        </div>
      </div>
    </div>
  `
}

function mostrarLivros(lista) {
  areaLivros.innerHTML = lista.map(criarCard).join("")
}

function mostrarCategorias() {
  const categorias = [
    "Todas",
    ...new Set(data.produtos.map(item => item.categoria))
  ]

  filtroCategoria.innerHTML = categorias.map(item => `

    <option value="${item}">
      ${item}
    </option>

  `).join("")
}

function filtrarLivros() {
  const texto = campoBusca.value.toLowerCase()
  const categoria = filtroCategoria.value

  const livrosFiltrados = data.produtos.filter(item => {

    return item.nome.toLowerCase().includes(texto)
    &&
    (
      categoria === "Todas"
      ||
      item.categoria === categoria
    )
  })

  mostrarLivros(livrosFiltrados)
}

mostrarDestaques()
mostrarCategorias()
mostrarLivros(data.produtos)

campoBusca.addEventListener("input", filtrarLivros)
filtroCategoria.addEventListener("change", filtrarLivros)