/* ==========================================================
   Chapa Quente - cardápio digital
   Edite os dados abaixo para mudar pratos, preços e fotos.
   ========================================================== */

// Número do WhatsApp da hamburgueria (código do país + DDD + número, só dígitos)
const WHATSAPP = "5511900000000";

const foto = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

// Para usar suas próprias fotos, troque foto("...") por "img/nome-do-arquivo.jpg"
const CATEGORIAS = ["Todos", "Hambúrgueres", "Porções", "Bebidas"];

const PRATOS = [
  {
    id: 1,
    nome: "Chapa Clássico",
    categoria: "Hambúrgueres",
    descricao: "Blend bovino 160 g, queijo cheddar, alface, tomate e molho da casa no pão brioche.",
    preco: 28.9,
    destaque: true,
    img: foto("1568901346375-23c9450c58cd"),
  },
  {
    id: 2,
    nome: "X-Bacon",
    categoria: "Hambúrgueres",
    descricao: "Blend 160 g, bacon crocante, queijo prato, cebola caramelizada e maionese defumada.",
    preco: 33.9,
    img: foto("1550547660-d9450f859349"),
  },
  {
    id: 3,
    nome: "Duplo Cheddar",
    categoria: "Hambúrgueres",
    descricao: "Dois blends de 120 g, cheddar cremoso em dobro, picles e molho especial.",
    preco: 38.9,
    destaque: true,
    img: foto("1571091718767-18b5b1457add"),
  },
  {
    id: 4,
    nome: "Smash da Casa",
    categoria: "Hambúrgueres",
    descricao: "Dois smashes prensados na chapa, queijo americano, cebola roxa e mostarda suave.",
    preco: 31.9,
    img: foto("1553979459-d2229ba7433b"),
  },
  {
    id: 5,
    nome: "Frango Crocante",
    categoria: "Hambúrgueres",
    descricao: "Sobrecoxa empanada, queijo muçarela, alface americana e maionese de ervas.",
    preco: 29.9,
    img: foto("1594212699903-ec8a3eca50f5"),
  },
  {
    id: 6,
    nome: "Batata Frita",
    categoria: "Porções",
    descricao: "Porção de 300 g, sequinha e dourada, com sal e páprica.",
    preco: 18.9,
    destaque: true,
    img: foto("1573080496219-bb080dd4f877"),
  },
  {
    id: 7,
    nome: "Batata com Cheddar e Bacon",
    categoria: "Porções",
    descricao: "Batata frita coberta com cheddar cremoso e farofa de bacon.",
    preco: 27.9,
    img: foto("1585109649139-366815a0d713"),
  },
  {
    id: 8,
    nome: "Anéis de Cebola",
    categoria: "Porções",
    descricao: "Cebola empanada e frita na hora, acompanha molho barbecue.",
    preco: 21.9,
    img: foto("1639024471283-03518883512d"),
  },
  {
    id: 9,
    nome: "Milk-shake de Chocolate",
    categoria: "Bebidas",
    descricao: "400 ml, sorvete de creme com calda de chocolate e chantilly.",
    preco: 19.9,
    destaque: true,
    img: foto("1572490122747-3968b75cc699"),
  },
  {
    id: 10,
    nome: "Refrigerante lata",
    categoria: "Bebidas",
    descricao: "Lata de 350 ml. Pergunte pelos sabores disponíveis.",
    preco: 6.5,
    img: foto("1581636625402-29b2a704ef13"),
  },
  {
    id: 11,
    nome: "Limonada Suíça",
    categoria: "Bebidas",
    descricao: "Limão batido com gelo e leite condensado, 400 ml.",
    preco: 12.9,
    img: foto("1523677011781-c91d1bbe2f9e"),
  },
];

/* ---------- Estado ---------- */
let categoriaAtual = "Todos";
const carrinho = {}; // { idDoPrato: quantidade }

/* ---------- Utilidades ---------- */
const $ = (seletor) => document.querySelector(seletor);

const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const buscarPrato = (id) => PRATOS.find((p) => p.id === id);

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* ---------- Fotos: se a imagem não carregar, mostra um bloco escuro com o nome ---------- */
function tratarFalhaDeFoto(img) {
  const caixa = img.closest(".foto");
  if (!caixa || caixa.classList.contains("foto--vazia")) return;
  caixa.classList.add("foto--vazia");
  caixa.dataset.nome = img.dataset.nome || img.alt || "";
  img.hidden = true;
}

function vigiarFotos(raiz = document) {
  raiz.querySelectorAll(".foto img").forEach((img) => {
    img.addEventListener("error", () => tratarFalhaDeFoto(img));
    if (img.complete && img.naturalWidth === 0) tratarFalhaDeFoto(img);
  });
}

/* ---------- Categorias ---------- */
function renderizarFiltros() {
  const caixa = $("#filtros");
  caixa.innerHTML = CATEGORIAS.map(
    (cat) =>
      `<button type="button" class="filtro" data-cat="${escapar(cat)}" aria-pressed="${cat === categoriaAtual}">${escapar(cat)}</button>`
  ).join("");
}

/* ---------- Pratos ---------- */
function renderizarPratos() {
  const lista = PRATOS.filter(
    (p) => categoriaAtual === "Todos" || p.categoria === categoriaAtual
  );

  $("#listaPratos").innerHTML = lista
    .map(
      (p) => `
      <article class="prato">
        <div class="prato__foto foto">
          <img src="${p.img}" alt="${escapar(p.nome)}" data-nome="${escapar(p.nome)}" loading="lazy">
          ${p.destaque ? '<span class="selo">Mais pedido</span>' : ""}
        </div>
        <div class="prato__corpo">
          <h3>${escapar(p.nome)}</h3>
          <p class="prato__desc">${escapar(p.descricao)}</p>
          <div class="prato__rodape">
            <strong class="prato__preco">${moeda(p.preco)}</strong>
            <button type="button" class="btn btn--adicionar" data-add="${p.id}">Adicionar</button>
          </div>
        </div>
      </article>`
    )
    .join("");

  vigiarFotos($("#listaPratos"));
}

/* ---------- Carrinho ---------- */
function totalItens() {
  return Object.values(carrinho).reduce((soma, qtd) => soma + qtd, 0);
}

function totalPedido() {
  return Object.entries(carrinho).reduce(
    (soma, [id, qtd]) => soma + buscarPrato(Number(id)).preco * qtd,
    0
  );
}

function renderizarCarrinho() {
  const ids = Object.keys(carrinho);

  $("#itensCarrinho").innerHTML = ids
    .map((id) => {
      const p = buscarPrato(Number(id));
      const qtd = carrinho[id];
      return `
      <li class="item">
        <div class="item__info">
          <strong>${escapar(p.nome)}</strong>
          <span>${moeda(p.preco)} cada</span>
        </div>
        <div class="item__qtd">
          <button type="button" data-menos="${id}" aria-label="Diminuir ${escapar(p.nome)}">−</button>
          <span aria-live="polite">${qtd}</span>
          <button type="button" data-mais="${id}" aria-label="Aumentar ${escapar(p.nome)}">+</button>
        </div>
        <strong class="item__subtotal">${moeda(p.preco * qtd)}</strong>
      </li>`;
    })
    .join("");

  const vazio = ids.length === 0;
  $("#carrinhoVazio").hidden = !vazio;
  $("#carrinhoRodape").hidden = vazio;
  $("#contador").textContent = totalItens();
  $("#totalPedido").textContent = moeda(totalPedido());
}

function adicionar(id) {
  carrinho[id] = (carrinho[id] || 0) + 1;
  renderizarCarrinho();
}

function alterarQuantidade(id, delta) {
  carrinho[id] = (carrinho[id] || 0) + delta;
  if (carrinho[id] <= 0) delete carrinho[id];
  renderizarCarrinho();
}

function limparPedido() {
  Object.keys(carrinho).forEach((id) => delete carrinho[id]);
  renderizarCarrinho();
}

function abrirCarrinho() {
  $("#fundo").hidden = false;
  $("#carrinho").hidden = false;
  document.body.classList.add("sem-rolagem");
  $("#fecharCarrinho").focus();
}

function fecharCarrinho() {
  $("#fundo").hidden = true;
  $("#carrinho").hidden = true;
  document.body.classList.remove("sem-rolagem");
  $("#abrirCarrinho").focus();
}

/* ---------- Envio pelo WhatsApp ---------- */
function mostrarErro(mensagem) {
  const erro = $("#erroPedido");
  erro.textContent = mensagem;
  erro.hidden = false;
}

function enviarPedido() {
  const nome = $("#nomeCliente").value.trim();
  const endereco = $("#enderecoCliente").value.trim();
  const obs = $("#obsCliente").value.trim();
  $("#erroPedido").hidden = true;

  if (totalItens() === 0) return mostrarErro("Adicione ao menos um item ao pedido.");
  if (!nome) return mostrarErro("Informe seu nome para continuar.");
  if (!endereco) return mostrarErro("Informe o endereço de entrega.");

  const linhas = Object.entries(carrinho).map(([id, qtd]) => {
    const p = buscarPrato(Number(id));
    return `${qtd}x ${p.nome} - ${moeda(p.preco * qtd)}`;
  });

  const mensagem = [
    "*Novo pedido - Chapa Quente*",
    "",
    ...linhas,
    "",
    `*Total:* ${moeda(totalPedido())}`,
    "",
    `*Nome:* ${nome}`,
    `*Endereço:* ${endereco}`,
    obs ? `*Observações:* ${obs}` : "",
  ]
    .filter((linha, i, arr) => !(linha === "" && arr[i - 1] === ""))
    .join("\n");

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
}

/* ---------- Eventos ---------- */
document.addEventListener("click", (e) => {
  const alvo = e.target.closest("button");
  if (!alvo) return;

  if (alvo.dataset.cat) {
    categoriaAtual = alvo.dataset.cat;
    renderizarFiltros();
    renderizarPratos();
  } else if (alvo.dataset.add) {
    adicionar(Number(alvo.dataset.add));
  } else if (alvo.dataset.mais) {
    alterarQuantidade(Number(alvo.dataset.mais), 1);
  } else if (alvo.dataset.menos) {
    alterarQuantidade(Number(alvo.dataset.menos), -1);
  }
});

$("#abrirCarrinho").addEventListener("click", abrirCarrinho);
$("#pedirAgora").addEventListener("click", abrirCarrinho);
$("#fecharCarrinho").addEventListener("click", fecharCarrinho);
$("#fundo").addEventListener("click", fecharCarrinho);
$("#enviarPedido").addEventListener("click", enviarPedido);
$("#limparPedido").addEventListener("click", limparPedido);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#carrinho").hidden) fecharCarrinho();
});

/* ---------- Início ---------- */
renderizarFiltros();
renderizarPratos();
renderizarCarrinho();
vigiarFotos();
