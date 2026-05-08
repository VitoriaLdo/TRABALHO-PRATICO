function renderCarousel() {
  const container = document.getElementById("carousel-itens");
  const destaques = data.produtos.filter(p => p.destaque);
  container.innerHTML = destaques.map((p, index) => `
    <div class="carousel-item ${index === 0 ? 'active' : ''}">
      <img src="${p.imagem}" class="d-block w-100" style="height: 400px; object-fit: cover;">
      <div class="carousel-caption d-none d-md-block" style="background: rgba(0,0,0,0.5); border-radius: 10px;">
        <h5>${p.nome}</h5>
      </div>
    </div>
  `).join("");
}

function createProductCard(produto) {
  const col = document.createElement("div");
  col.className = "col-12 col-md-6 col-lg-3";
  col.innerHTML = `
    <div class="card h-100">
      <img src="${produto.imagem}" alt="${produto.nome}">
      <div class="card-body">
        <h3>${produto.nome}</h3>
        <p><strong>Categoria:</strong> ${produto.categoria}</p>
        <p>R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="openDetails(${produto.id})">Ver Detalhes</button>
        <button onclick="toggleHighlight(this)">Destacar</button>
      </div>
    </div>
  `;
  return col;
}

function renderProducts(lista) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  lista.forEach(p => container.appendChild(createProductCard(p)));
}

function renderCategories() {
  const select = document.querySelector("#category");
  const categorias = ["Todas", ...new Set(data.produtos.map(p => p.categoria))];
  select.innerHTML = categorias.map(c => `<option value="${c}">${c}</option>`).join("");
}

function filterProducts() {
  const search = document.querySelector("#search").value.toLowerCase();
  const cat = document.querySelector("#category").value;
  const filtrados = data.produtos.filter(p => 
    p.nome.toLowerCase().includes(search) && (cat === "Todas" || p.categoria === cat)
  );
  renderProducts(filtrados);
}

function openDetails(id) {
  window.location.href = `detalhes.html?id=${id}`;
}

function toggleHighlight(botao) {
  const card = botao.closest(".card");
  card.classList.toggle("highlight");
}

document.getElementById("btnRender").addEventListener("click", () => {
  renderProducts(data.produtos);
});

document.querySelector("#search").addEventListener("input", filterProducts);
document.querySelector("#category").addEventListener("change", filterProducts);

renderCarousel();
renderCategories();
renderProducts(data.produtos);